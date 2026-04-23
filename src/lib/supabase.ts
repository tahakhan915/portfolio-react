import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://cwcxuomrnlfuuvxlxviw.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImZlYzljMmRhLWMyYTktNDMyMi1iOWE3LTcyMzAzMzcyNGYzYyJ9.eyJwcm9qZWN0SWQiOiJjd2N4dW9tcm5sZnV1dnhseHZpdyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc2OTQxMDU3LCJleHAiOjIwOTIzMDEwNTcsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.zBeCKn66gYEKM9awtFpxK8yeMl5wmWaXRhw2EecTIHQ';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };