<script setup>
const { loggedIn, user, session, fetch, clear, openInPopup } = useUserSession()

const username = ref()
const password = ref()
const error = ref('')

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

if(!username.value || !password.value){
    error.value = 'Username or password empty';
    return;
  }
}
 
</script>

<template>
  <div>
    <h1>Not logged in</h1>
    <UForm>

      <div>
        Username
        <UInput v-model="username" /> 
      </div>

      <div>
        Password
        <UInput type="password" v-model="password" />
      </div>

        <UButton 
        @click="submitLogin" 
        label="login" 
        color="secondary" 
        variant="outline" /> 

        <p v-if="error">
          {{ error }}
        </p>

    </UForm>
    <a href="/auth/github"></a>
    <!-- or open the OAuth route in a popup -->
    <button @click="openInPopup('/auth/github') " >Login with GitHub</button>
  </div>
</template>
