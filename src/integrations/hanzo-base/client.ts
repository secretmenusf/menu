/**
 * Native Hanzo Base client for SF Secret Menu.
 *
 * Uses Hanzo Base hosted natively on Hanzo Cloud (`/v1/base/*`) and Hanzo IAM OAuth2
 * (`/v1/base/collections/users/auth-methods` + `auth-with-oauth2`).
 * Zero third-party BaaS dependencies.
 */

const DEFAULT_PUBLIC_BASE_HOST = 'https://secretmenusf.hanzo.app';
const AUTH_STORAGE_KEY = 'hanzo_base_auth_v1';
const OAUTH_STATE_KEY = 'hanzo_base_oauth_state_v1';

export interface HanzoUser {
  id: string;
  email?: string;
  name?: string;
  avatar?: string;
  user_metadata?: Record<string, unknown>;
}

export interface HanzoSession {
  access_token: string;
  token_type: 'bearer';
  user: HanzoUser;
}

export class HanzoAuthError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'HanzoAuthError';
    this.status = status;
  }
}

export interface QueryResult<T = unknown> {
  data: T | null;
  error: Error | null;
  count?: number | null;
}

const COLLECTION_MAP: Record<string, string> = {
  profiles: 'sm_profiles',
  addresses: 'sm_addresses',
  menu_weeks: 'sm_menu_weeks',
  menu_items: 'sm_menu_items',
  orders: 'sm_orders',
  admin_orders_summary: 'sm_orders',
  subscriptions: 'sm_subscriptions',
  referrals: 'sm_referrals',
  testimonial_submissions: 'sm_testimonial_submissions',
  testimonials: 'sm_testimonial_submissions',
  organizations: 'sm_organizations',
  organization_members: 'sm_organization_members',
  organization_credits: 'sm_organization_credits',
  organization_invoices: 'sm_organization_invoices',
  user_roles: 'sm_user_roles',
  support_tickets: 'sm_support_tickets',
  sm_support_tickets: 'sm_support_tickets',
};

export function resolveHanzoBaseHost(): string {
  const configured = (import.meta.env.VITE_HANZO_BASE_URL as string | undefined)?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.hanzo.app')) {
    return window.location.origin;
  }
  return DEFAULT_PUBLIC_BASE_HOST;
}

export function baseApiUrl(path: string): string {
  const host = resolveHanzoBaseHost();
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${host}/v1/base${clean}`;
}

export function baseFileUrl(collectionIdOrName: string, recordId: string, filename: string): string {
  return baseApiUrl(`/files/${encodeURIComponent(collectionIdOrName)}/${encodeURIComponent(recordId)}/${encodeURIComponent(filename)}`);
}

type AuthChangeCallback = (event: 'SIGNED_IN' | 'SIGNED_OUT' | 'TOKEN_REFRESHED', session: HanzoSession | null) => void;

const authListeners = new Set<AuthChangeCallback>();

function readStoredSession(): HanzoSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as HanzoSession;
    if (!parsed?.access_token || !parsed?.user?.id) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredSession(session: HanzoSession | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (session) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

function notifyAuth(event: 'SIGNED_IN' | 'SIGNED_OUT' | 'TOKEN_REFRESHED', session: HanzoSession | null) {
  authListeners.forEach((cb) => {
    try {
      cb(event, session);
    } catch (err) {
      console.error('Hanzo Base auth listener error:', err);
    }
  });
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(extra || {}),
  };
  const session = readStoredSession();
  if (session?.access_token) {
    headers.Authorization = `Bearer ${session.access_token}`;
  }
  return headers;
}

async function baseFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: T | null; error: Error | null }> {
  try {
    const headers = authHeaders(
      init.body instanceof FormData
        ? undefined
        : { 'Content-Type': 'application/json' }
    );
    const res = await fetch(baseApiUrl(path), {
      ...init,
      headers: { ...headers, ...(init.headers as Record<string, string> | undefined) },
    });
    if (res.status === 204) {
      return { ok: true, status: 204, data: null, error: null };
    }
    const text = await res.text();
    let json: unknown = null;
    if (text) {
      try {
        json = JSON.parse(text);
      } catch {
        json = text;
      }
    }
    if (!res.ok) {
      const msg =
        (typeof json === 'object' && json !== null && 'message' in json && String((json as { message: unknown }).message)) ||
        `Hanzo Base request failed (${res.status})`;
      return { ok: false, status: res.status, data: null, error: new HanzoAuthError(msg, res.status) };
    }
    return { ok: true, status: res.status, data: json as T, error: null };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: err instanceof Error ? err : new Error(String(err)),
    };
  }
}

function escapeFilterValue(val: unknown): string {
  if (val === null || val === undefined) return '""';
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  const s = String(val).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  return `"${s}"`;
}

function normalizeRecord(table: string, rec: Record<string, unknown>): Record<string, unknown> {
  if (!rec || typeof rec !== 'object') return rec;
  if (table === 'profiles' && rec.user_id && !rec.id) {
    return { ...rec, id: rec.user_id };
  }
  return rec;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
class HanzoQueryBuilder<T = any> implements PromiseLike<QueryResult<T>> {
  private readonly table: string;
  private readonly collection: string;
  private op: 'select' | 'insert' | 'update' | 'upsert' | 'delete' = 'select';
  private payload: unknown = null;
  private filters: string[] = [];
  private sortClause = '';
  private limitCount = 200;
  private wantSingle = false;
  private wantMaybeSingle = false;
  private wantCountHead = false;

  constructor(table: string) {
    this.table = table;
    this.collection = COLLECTION_MAP[table] || table;
  }

  private mapField(column: string): string {
    if (this.table === 'profiles' && column === 'id') return 'user_id';
    return column;
  }

  select(_columns = '*', options?: { count?: 'exact' | 'planned' | 'estimated'; head?: boolean }): this {
    if (options?.count && options?.head) {
      this.wantCountHead = true;
    }
    return this;
  }

  insert(values: Record<string, unknown> | Record<string, unknown>[]): this {
    this.op = 'insert';
    this.payload = values;
    return this;
  }

  update(values: Record<string, unknown>): this {
    this.op = 'update';
    this.payload = values;
    return this;
  }

  upsert(values: Record<string, unknown> | Record<string, unknown>[]): this {
    this.op = 'upsert';
    this.payload = values;
    return this;
  }

  delete(): this {
    this.op = 'delete';
    return this;
  }

  eq(column: string, value: unknown): this {
    this.filters.push(`${this.mapField(column)} = ${escapeFilterValue(value)}`);
    return this;
  }

  neq(column: string, value: unknown): this {
    this.filters.push(`${this.mapField(column)} != ${escapeFilterValue(value)}`);
    return this;
  }

  gt(column: string, value: unknown): this {
    this.filters.push(`${this.mapField(column)} > ${escapeFilterValue(value)}`);
    return this;
  }

  gte(column: string, value: unknown): this {
    this.filters.push(`${this.mapField(column)} >= ${escapeFilterValue(value)}`);
    return this;
  }

  lt(column: string, value: unknown): this {
    this.filters.push(`${this.mapField(column)} < ${escapeFilterValue(value)}`);
    return this;
  }

  lte(column: string, value: unknown): this {
    this.filters.push(`${this.mapField(column)} <= ${escapeFilterValue(value)}`);
    return this;
  }

  in(column: string, values: unknown[]): this {
    if (!values.length) {
      this.filters.push('1 = 0');
      return this;
    }
    const field = this.mapField(column);
    const expr = values.map((v) => `${field} = ${escapeFilterValue(v)}`).join(' || ');
    this.filters.push(`(${expr})`);
    return this;
  }

  order(column: string, options?: { ascending?: boolean }): this {
    const asc = options?.ascending ?? true;
    this.sortClause = asc ? column : `-${column}`;
    return this;
  }

  limit(n: number): this {
    this.limitCount = n;
    return this;
  }

  single(): this {
    this.wantSingle = true;
    this.limitCount = Math.min(this.limitCount, 2);
    return this;
  }

  maybeSingle(): this {
    this.wantMaybeSingle = true;
    this.limitCount = Math.min(this.limitCount, 2);
    return this;
  }

  private async listMatched(): Promise<{ items: Record<string, unknown>[]; totalItems: number; error: Error | null }> {
    const params = new URLSearchParams();
    params.set('perPage', String(this.wantCountHead ? 1 : this.limitCount));
    if (this.filters.length > 0) {
      params.set('filter', this.filters.join(' && '));
    }
    if (this.sortClause) {
      params.set('sort', this.sortClause);
    }
    const res = await baseFetch<{ items?: Record<string, unknown>[]; totalItems?: number }>(
      `/collections/${encodeURIComponent(this.collection)}/records?${params.toString()}`,
      { method: 'GET' }
    );
    if (!res.ok) {
      return { items: [], totalItems: 0, error: res.error };
    }
    const items = (res.data?.items || []).map((r) => normalizeRecord(this.table, r));
    return { items, totalItems: res.data?.totalItems ?? items.length, error: null };
  }

  private async execute(): Promise<QueryResult<T>> {
    if (this.op === 'select') {
      const { items, totalItems, error } = await this.listMatched();
      if (error) return { data: null, error, count: null };
      if (this.wantCountHead) {
        return { data: null, error: null, count: totalItems };
      }
      if (this.wantSingle) {
        if (!items.length) {
          return { data: null, error: new Error('Record not found') };
        }
        return { data: items[0] as T, error: null, count: totalItems };
      }
      if (this.wantMaybeSingle) {
        return { data: (items[0] ?? null) as T, error: null, count: totalItems };
      }
      return { data: items as T, error: null, count: totalItems };
    }

    if (this.op === 'insert' || this.op === 'upsert') {
      const rows = Array.isArray(this.payload) ? this.payload : [this.payload];
      const created: Record<string, unknown>[] = [];
      for (const row of rows) {
        const body = { ...(row as Record<string, unknown>) };
        if (this.table === 'profiles' && body.id && !body.user_id) {
          body.user_id = body.id;
          delete body.id;
        }
        const res = await baseFetch<Record<string, unknown>>(
          `/collections/${encodeURIComponent(this.collection)}/records`,
          { method: 'POST', body: JSON.stringify(body) }
        );
        if (!res.ok) return { data: null, error: res.error };
        if (res.data) created.push(normalizeRecord(this.table, res.data));
      }
      const data = this.wantSingle || this.wantMaybeSingle ? (created[0] ?? null) : created;
      return { data: data as T, error: null };
    }

    if (this.op === 'update') {
      const { items, error } = await this.listMatched();
      if (error) return { data: null, error };
      const updated: Record<string, unknown>[] = [];
      for (const item of items) {
        const id = String(item.id || '');
        if (!id) continue;
        const res = await baseFetch<Record<string, unknown>>(
          `/collections/${encodeURIComponent(this.collection)}/records/${encodeURIComponent(id)}`,
          { method: 'PATCH', body: JSON.stringify(this.payload) }
        );
        if (!res.ok) return { data: null, error: res.error };
        if (res.data) updated.push(normalizeRecord(this.table, res.data));
      }
      const data = this.wantSingle || this.wantMaybeSingle ? (updated[0] ?? null) : updated;
      return { data: data as T, error: null };
    }

    if (this.op === 'delete') {
      const { items, error } = await this.listMatched();
      if (error) return { data: null, error };
      for (const item of items) {
        const id = String(item.id || '');
        if (!id) continue;
        const res = await baseFetch(
          `/collections/${encodeURIComponent(this.collection)}/records/${encodeURIComponent(id)}`,
          { method: 'DELETE' }
        );
        if (!res.ok) return { data: null, error: res.error };
      }
      return { data: null, error: null };
    }

    return { data: null, error: new Error(`Unsupported operation: ${this.op}`) };
  }

  then<TResult1 = QueryResult<T>, TResult2 = never>(
    onfulfilled?: ((value: QueryResult<T>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected);
  }
}

interface OAuthProviderInfo {
  name: string;
  state: string;
  codeVerifier: string;
  authUrl?: string;
  authURL?: string;
}

async function completeOAuthRedirectIfPresent(): Promise<HanzoSession | null> {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const state = params.get('state');
  if (!code || !state) return null;

  const rawSaved = window.sessionStorage.getItem(OAUTH_STATE_KEY);
  if (!rawSaved) return null;

  try {
    const saved = JSON.parse(rawSaved) as {
      provider: string;
      state: string;
      codeVerifier: string;
      redirectUrl: string;
    };
    if (saved.state !== state) return null;
    window.sessionStorage.removeItem(OAUTH_STATE_KEY);

    const res = await baseFetch<{ token: string; record: Record<string, unknown> }>(
      '/collections/users/auth-with-oauth2',
      {
        method: 'POST',
        body: JSON.stringify({
          provider: saved.provider,
          code,
          codeVerifier: saved.codeVerifier,
          redirectUrl: saved.redirectUrl,
        }),
      }
    );

    // Clean OAuth params from URL
    params.delete('code');
    params.delete('state');
    const cleanSearch = params.toString();
    const cleanUrl = `${window.location.pathname}${cleanSearch ? `?${cleanSearch}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', cleanUrl);

    if (!res.ok || !res.data?.token) return null;

    const rec = res.data.record || {};
    const session: HanzoSession = {
      access_token: res.data.token,
      token_type: 'bearer',
      user: {
        id: String(rec.id || ''),
        email: rec.email ? String(rec.email) : undefined,
        name: rec.name ? String(rec.name) : undefined,
        avatar: rec.avatar ? String(rec.avatar) : undefined,
      },
    };
    writeStoredSession(session);
    notifyAuth('SIGNED_IN', session);
    return session;
  } catch {
    return null;
  }
}

async function startHanzoIamOAuth(redirectPath?: string): Promise<{ error: HanzoAuthError | null }> {
  const res = await baseFetch<{
    oauth2?: { providers?: OAuthProviderInfo[] };
    authProviders?: OAuthProviderInfo[];
  }>('/collections/users/auth-methods', { method: 'GET' });

  if (!res.ok) {
    return { error: new HanzoAuthError(res.error?.message || 'Hanzo IAM auth unavailable', res.status) };
  }

  const providers = res.data?.oauth2?.providers || res.data?.authProviders || [];
  const iam = providers.find((p) => p.name === 'iam') || providers[0];
  const rawAuthUrl = iam?.authUrl || iam?.authURL;

  if (!iam || !rawAuthUrl) {
    return { error: new HanzoAuthError('Hanzo IAM OAuth provider is not configured on this Base') };
  }

  const redirectUrl = redirectPath
    ? `${window.location.origin}${redirectPath.startsWith('/') ? redirectPath : `/${redirectPath}`}`
    : `${window.location.origin}${window.location.pathname}`;

  window.sessionStorage.setItem(
    OAUTH_STATE_KEY,
    JSON.stringify({
      provider: iam.name,
      state: iam.state,
      codeVerifier: iam.codeVerifier,
      redirectUrl,
    })
  );

  const target = `${rawAuthUrl}${encodeURIComponent(redirectUrl)}`;
  window.location.href = target;
  return { error: null };
}

export interface HanzoRealtimeHandle {
  close: () => void;
}

/**
 * Subscribe to Hanzo Base SSE realtime updates for a collection record.
 */
export function subscribeToRecord(
  table: string,
  recordId: string,
  onUpdate: (record: Record<string, unknown>) => void,
  onStatus?: (connected: boolean, error?: string) => void
): HanzoRealtimeHandle {
  const collection = COLLECTION_MAP[table] || table;
  let es: EventSource | null = null;
  let closed = false;

  (async () => {
    const tokenRes = await baseFetch<{ token?: string }>('/realtime/token', { method: 'POST' });
    if (closed) return;
    const grant = tokenRes.data?.token;
    const url = grant
      ? baseApiUrl(`/realtime?token=${encodeURIComponent(grant)}`)
      : baseApiUrl('/realtime');
    try {
      es = new EventSource(url);
      es.addEventListener('PB_CONNECT', async (ev: MessageEvent) => {
        try {
          const parsed = JSON.parse(ev.data || '{}') as { clientId?: string };
          if (parsed.clientId) {
            await baseFetch('/realtime', {
              method: 'POST',
              body: JSON.stringify({
                clientId: parsed.clientId,
                subscriptions: [`${collection}/${recordId}`],
              }),
            });
            onStatus?.(true);
          }
        } catch {
          onStatus?.(false, 'Failed to register realtime subscription');
        }
      });
      es.addEventListener(`${collection}/${recordId}`, (ev: MessageEvent) => {
        try {
          const parsed = JSON.parse(ev.data || '{}') as { record?: Record<string, unknown> };
          if (parsed.record) onUpdate(parsed.record);
        } catch {
          // Ignore malformed event
        }
      });
      es.onerror = () => {
        onStatus?.(false, 'Realtime connection interrupted');
      };
    } catch {
      onStatus?.(false, 'Realtime unavailable');
    }
  })();

  return {
    close: () => {
      closed = true;
      es?.close();
    },
  };
}

/**
 * Submit a testimonial with optional photo/video attachments natively to Hanzo Base S3 storage.
 */
export async function submitTestimonialWithMedia(params: {
  user_id?: string | null;
  name: string;
  email?: string | null;
  rating: number;
  text?: string | null;
  social_platform?: string | null;
  social_handle?: string | null;
  social_url?: string | null;
  videoFile?: File | null;
  imageFiles?: File[];
}): Promise<{ data: Record<string, unknown> | null; error: Error | null }> {
  const form = new FormData();
  form.append('name', params.name);
  if (params.email) form.append('email', params.email);
  form.append('rating', String(params.rating));
  if (params.text) form.append('text', params.text);
  form.append('status', 'pending');
  if (params.social_platform) form.append('social_platform', params.social_platform);
  if (params.social_handle) form.append('social_handle', params.social_handle);
  if (params.social_url) form.append('social_url', params.social_url);

  if (params.videoFile) {
    form.append('media', params.videoFile);
  }
  for (const img of params.imageFiles || []) {
    form.append('media', img);
  }

  const res = await baseFetch<Record<string, unknown>>(
    '/collections/sm_testimonial_submissions/records',
    { method: 'POST', body: form }
  );

  if (!res.ok) {
    return { data: null, error: res.error };
  }
  return { data: res.data, error: null };
}

export const hanzoBase = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  from<T = any>(table: string): HanzoQueryBuilder<T> {
    return new HanzoQueryBuilder<T>(table);
  },

  async rpc<T = unknown>(fnName: string, args: Record<string, unknown> = {}): Promise<QueryResult<T>> {
    if (fnName === 'process_referral') {
      const code = String(args.referrer_code || '').toUpperCase();
      const referredUserId = String(args.referred_user_id || '');
      if (!code || !referredUserId) {
        return { data: false as T, error: null };
      }
      const { data: referrer } = await hanzoBase
        .from<Record<string, unknown>>('profiles')
        .select('*')
        .eq('referral_code', code)
        .maybeSingle();
      if (!referrer || !referrer.user_id || Number(referrer.invites_remaining ?? 0) <= 0) {
        return { data: false as T, error: null };
      }
      const { error } = await hanzoBase.from('referrals').insert({
        referrer_id: referrer.user_id,
        referred_id: referredUserId,
        referral_code: code,
        status: 'signed_up',
        signed_up_at: new Date().toISOString(),
      });
      if (error) return { data: false as T, error };
      return { data: true as T, error: null };
    }
    return { data: null, error: new Error(`Unknown Hanzo Base RPC: ${fnName}`) };
  },

  auth: {
    async getSession(): Promise<{ data: { session: HanzoSession | null }; error: null }> {
      const oauthSession = await completeOAuthRedirectIfPresent();
      if (oauthSession) {
        return { data: { session: oauthSession }, error: null };
      }
      return { data: { session: readStoredSession() }, error: null };
    },

    onAuthStateChange(cb: AuthChangeCallback): { data: { subscription: { unsubscribe: () => void } } } {
      authListeners.add(cb);
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              authListeners.delete(cb);
            },
          },
        },
      };
    },

    async signInWithHanzo(redirectPath?: string): Promise<{ error: HanzoAuthError | null }> {
      return startHanzoIamOAuth(redirectPath);
    },

    async signUp(_opts?: { email?: string; password?: string; options?: Record<string, unknown> }): Promise<{ error: HanzoAuthError | null }> {
      return startHanzoIamOAuth('/');
    },

    async signInWithPassword(_opts?: { email?: string; password?: string }): Promise<{ error: HanzoAuthError | null }> {
      return startHanzoIamOAuth('/');
    },

    async signInWithOtp(opts?: { email?: string; options?: { emailRedirectTo?: string } }): Promise<{ error: HanzoAuthError | null }> {
      const path = opts?.options?.emailRedirectTo
        ? new URL(opts.options.emailRedirectTo).pathname
        : '/';
      return startHanzoIamOAuth(path);
    },

    async signOut(): Promise<{ error: null }> {
      writeStoredSession(null);
      notifyAuth('SIGNED_OUT', null);
      return { error: null };
    },

    async resetPasswordForEmail(_email: string): Promise<{ error: HanzoAuthError | null }> {
      window.open('https://hanzo.id/forget', '_blank', 'noopener,noreferrer');
      return { error: null };
    },

    async updateUser(_updates: Record<string, unknown>): Promise<{ error: HanzoAuthError | null }> {
      window.open('https://hanzo.id/account', '_blank', 'noopener,noreferrer');
      return { error: null };
    },
  },
};
