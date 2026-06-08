import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabase = createClient(
  "https://jkhqjrgcelqbvzesaszn.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpraHFqcmdjZWxxYnZ6ZXNhc3puIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MDg5OTYsImV4cCI6MjA5NDA4NDk5Nn0.vjO1DbCv5-DLIzH6FgDysODUTWCDdrJT-vbAEGX1Xe4"
);

// LOGIN
window.login = async function () {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    document.getElementById("error").innerText = error.message;
    return;
  }

  // SOLO AQUÍ
  window.location.href = "index.html";
};