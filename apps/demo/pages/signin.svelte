<!-- A page with no layout, in plain markup, as a sign-in or consent page would be. -->
<main class="kiff-prose">
  <h1>Sign in</h1>
  <p>This page uses no layout and no components. Nothing is sent anywhere.</p>
  <form action="/signin">
    <label for="email">Email</label>
    <input id="email" type="email" autocomplete="email" />
    <button>Send a link</button>
  </form>
</main>

<!-- A style block makes Svelte add a class to these elements. The button must keep its look. -->
<style>
  h1 {
    letter-spacing: -0.01em;
  }
  button {
    justify-self: start;
  }
</style>
