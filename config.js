import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

    // 🔹 SUPABASE CONFIG
    const supabaseUrl = 'https://dbxzucsryxjgdrnvnura.supabase.co'
    const supabaseKey = 'YeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRieHp1Y3NyeXhqZ2RybnZudXJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwNjcwNzgsImV4cCI6MjA4MTY0MzA3OH0.2oDqYrbYb-d9-iq03WgzNrxeyHfX7qzzFuhWFTiO7nE'
    const supabase = createClient(supabaseUrl, supabaseKey)


// export default supabase