const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function testUpload() {
  // Use a dummy text file instead of an image
  const content = 'test content';
  const { data, error } = await supabase.storage
    .from('product-images')
    .upload('test-upload.txt', content, { contentType: 'text/plain' });

  if (error) {
    console.error("Upload error:", error);
  } else {
    console.log("Upload success:", data);
  }
}

testUpload();
