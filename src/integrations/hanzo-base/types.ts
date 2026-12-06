export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string;
          name: string;
          billing_email: string;
          billing_contact_name: string | null;
          billing_method: Database['public']['Enums']['billing_method'];
          ramp_customer_id: string | null;
          stripe_customer_id: string | null;
          notes: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['organizations']['Row']> & {
          name: string;
          billing_email: string;
        };
        Update: Partial<Database['public']['Tables']['organizations']['Row']>;
      };
      organization_members: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string | null;
          email: string;
          name: string | null;
          role: Database['public']['Enums']['org_member_role'];
          can_place_orders: boolean;
          can_customize_orders: boolean;
          can_view_invoices: boolean;
          invite_token: string | null;
          invite_expires_at: string | null;
          joined_at: string | null;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['organization_members']['Row']> & {
          organization_id: string;
          email: string;
        };
        Update: Partial<Database['public']['Tables']['organization_members']['Row']>;
      };
      organization_credits: {
        Row: {
          id: string;
          organization_id: string;
          credit_type: Database['public']['Enums']['credit_type'];
          credits_amount_cents: number;
          credits_remaining_cents: number;
          valid_from: string;
          valid_until: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['organization_credits']['Row']> & {
          organization_id: string;
          valid_from: string;
        };
        Update: Partial<Database['public']['Tables']['organization_credits']['Row']>;
      };
      organization_invoices: {
        Row: {
          id: string;
          organization_id: string;
          invoice_number: string;
          amount_cents: number;
          status: Database['public']['Enums']['invoice_status'];
          payment_method: string | null;
          payment_reference: string | null;
          due_date: string | null;
          paid_at: string | null;
          description: string | null;
          line_items: Json | null;
          notes: string | null;
          sent_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['organization_invoices']['Row']> & {
          organization_id: string;
          invoice_number: string;
          amount_cents: number;
        };
        Update: Partial<Database['public']['Tables']['organization_invoices']['Row']>;
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          label: string;
          street_address: string;
          apt_suite: string | null;
          city: string;
          state: string;
          zip_code: string;
          delivery_instructions: string | null;
          is_default: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['addresses']['Row']> & {
          user_id: string;
          label: string;
          street_address: string;
          city: string;
          state: string;
          zip_code: string;
        };
        Update: Partial<Database['public']['Tables']['addresses']['Row']>;
      };
      menu_items: {
        Row: {
          created_at: string;
          day_number: number;
          description: string | null;
          gluten_free: boolean;
          id: string;
          meal_type: string;
          menu_week_id: string;
          name: string;
          ritual: string | null;
          symbol: string | null;
          vegetarian: boolean;
        };
        Insert: Partial<Database['public']['Tables']['menu_items']['Row']> & {
          day_number: number;
          menu_week_id: string;
          name: string;
        };
        Update: Partial<Database['public']['Tables']['menu_items']['Row']>;
      };
      menu_weeks: {
        Row: {
          created_at: string;
          id: string;
          is_active: boolean;
          price_cents: number;
          updated_at: string;
          week_start_date: string;
        };
        Insert: Partial<Database['public']['Tables']['menu_weeks']['Row']> & {
          week_start_date: string;
        };
        Update: Partial<Database['public']['Tables']['menu_weeks']['Row']>;
      };
      orders: {
        Row: {
          created_at: string;
          delivery_notes: string | null;
          id: string;
          menu_week_id: string | null;
          payment_method: string;
          payment_status: string;
          status: string;
          stripe_payment_id: string | null;
          total_cents: number;
          updated_at: string;
          user_id: string | null;
          wallet_tx_hash: string | null;
          organization_id: string | null;
          order_notes: string | null;
          admin_notes: string | null;
          line_items: Json | null;
          invoice_id: string | null;
        };
        Insert: Partial<Database['public']['Tables']['orders']['Row']> & {
          payment_method: string;
          total_cents: number;
        };
        Update: Partial<Database['public']['Tables']['orders']['Row']>;
      };
      profiles: {
        Row: {
          created_at: string;
          email: string | null;
          id: string;
          user_id?: string | null;
          name: string | null;
          phone: string | null;
          updated_at: string;
          wallet_address: string | null;
          referral_code: string | null;
          referred_by: string | null;
          invites_remaining: number;
        };
        Insert: Partial<Database['public']['Tables']['profiles']['Row']> & {
          id: string;
        };
        Update: Partial<Database['public']['Tables']['profiles']['Row']>;
      };
      referrals: {
        Row: {
          id: string;
          referrer_id: string;
          referred_id: string | null;
          referral_code: string;
          status: Database['public']['Enums']['referral_status'];
          created_at: string;
          signed_up_at: string | null;
          first_order_at: string | null;
        };
        Insert: Partial<Database['public']['Tables']['referrals']['Row']> & {
          referrer_id: string;
          referral_code: string;
        };
        Update: Partial<Database['public']['Tables']['referrals']['Row']>;
      };
      subscriptions: {
        Row: {
          cancelled_at: string | null;
          created_at: string;
          id: string;
          payment_method: string;
          status: string;
          stripe_subscription_id: string | null;
          user_id: string;
          wallet_address: string | null;
          tier_id?: string | null;
          credits_remaining_cents?: number;
          credits_total_cents?: number;
          current_period_end?: string | null;
        };
        Insert: Partial<Database['public']['Tables']['subscriptions']['Row']> & {
          payment_method: string;
          user_id: string;
        };
        Update: Partial<Database['public']['Tables']['subscriptions']['Row']>;
      };
      testimonial_submissions: {
        Row: {
          id: string;
          user_id?: string | null;
          name: string;
          email?: string | null;
          rating: number;
          text: string | null;
          consent?: boolean;
          status: string;
          video_url: string | null;
          image_urls: string[] | null;
          social_platform: string | null;
          social_handle: string | null;
          social_url: string | null;
          media?: string[];
          created_at: string;
          updated_at?: string;
        };
        Insert: Partial<Database['public']['Tables']['testimonial_submissions']['Row']> & {
          name: string;
        };
        Update: Partial<Database['public']['Tables']['testimonial_submissions']['Row']>;
      };
      user_roles: {
        Row: {
          created_at: string;
          id: string;
          role: Database['public']['Enums']['app_role'];
          user_id: string;
        };
        Insert: Partial<Database['public']['Tables']['user_roles']['Row']> & {
          role: Database['public']['Enums']['app_role'];
          user_id: string;
        };
        Update: Partial<Database['public']['Tables']['user_roles']['Row']>;
      };
    };
    Views: {
      admin_orders_summary: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          status: string;
          payment_status: string;
          payment_method: string;
          total_cents: number;
          delivery_notes: string | null;
          admin_notes: string | null;
          organization_name: string | null;
          billing_contact_name: string | null;
          billing_email: string | null;
          invoice_number: string | null;
          invoice_status: string | null;
          customer_name: string | null;
          customer_email: string | null;
        };
      };
    };
    Enums: {
      app_role: 'admin' | 'user';
      referral_status: 'pending' | 'signed_up' | 'first_order' | 'active';
      billing_method: 'stripe' | 'ramp' | 'ach' | 'invoice';
      org_member_role: 'owner' | 'admin' | 'member';
      credit_type: 'weekly' | 'one_time' | 'rollover';
      invoice_status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
    };
  };
};

type DefaultSchema = Database['public'];

export type Tables<T extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])> =
  T extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][T]['Row']
    : T extends keyof DefaultSchema['Views']
      ? DefaultSchema['Views'][T]['Row']
      : never;

export type TablesInsert<T extends keyof DefaultSchema['Tables']> =
  DefaultSchema['Tables'][T]['Insert'];

export type TablesUpdate<T extends keyof DefaultSchema['Tables']> =
  DefaultSchema['Tables'][T]['Update'];

export type Enums<T extends keyof DefaultSchema['Enums']> = DefaultSchema['Enums'][T];
