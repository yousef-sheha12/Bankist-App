import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://atljunfnbkorfsuxfpld.supabase.co";
const supabaseAnonKey = "sb_publishable_NRNyRk9zxZLnnl0fGpLu6w_dEw0UW4n";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
