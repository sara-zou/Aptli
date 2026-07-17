<script setup>
const { loggedIn, user, session, fetch, clear, openInPopup } = useUserSession()


const username = ref()
const password = ref()
const submitLogin =  () => {
    console.log(
        "username",
        username.value,
        "password",
        password.value,
    )
//*** */
    const result = $fetch('api/auth/login', 
    {method:'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({username, password})
},  )
}
 
</script>

<template>
  <div>
    <h1>Not logged in</h1>
    <UButton label="login" color="secondary" variant="outline" /> 
    <UForm>
        Username
        <UInput v-model="username" /> 
        Password
        <Uinput type="password" v-model="password" />
        <UButton @click="submitLogin" />
    </UForm>
    <a href="/auth/github">Login with GitHub</a>
    <!-- or open the OAuth route in a popup -->
    <button @click="openInPopup('/auth/github')">Login with GitHub</button>
  </div>
</template>
