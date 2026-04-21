<script lang="ts">
	import favicon from "$lib/assets/favicon.svg";
	import "./style.css";
	import { authService } from "$lib/auth.svelte";

	let { children } = $props();
	let username = $state("");
	let password = $state("");

	const validform = $derived(username.length > 0 && password.length > 0);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if authService.isLoggedIn}
	Logged in as {authService.user?.email}
	<button onclick={() => authService.logout()}>Logout</button>
	{@render children()}
{:else}
	<div class="login">
		<h1>Todo App</h1>
		<label for="username">Username</label>
		<input id="username" type="text" bind:value={username} /><br />
		<label for="password">Password</label>
		<input id="password" type="password" bind:value={password} /><br />
		<button
			onclick={() => authService.login(username, password)}
			disabled={!validform}
		>
			Login with username and password
		</button>
		<button onclick={() => authService.loginWithGoogle()}
			>Login with Google</button
		>
	</div>
{/if}
