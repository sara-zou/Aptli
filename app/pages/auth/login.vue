<script setup>
const { fetch: refreshSession, openInPopup } = useUserSession()

const username = ref()
const password = ref()
const error = ref('')

const submitLogin = async () => {

  error.value = ''

  if (!username.value || !password.value) {
    error.value = 'Username or password cannot be empty'
    return
  }

    console.log(
        "username",
        username.value,
        "password",
        password.value,
    )
//*** */
try{
    await $fetch('/api/auth/login', 
    {method:'POST', 
    body: {login: username.value,
        password: password.value}

},  )

  await refreshSession()
  alert('Login successful')
} catch(err){
  error.value = err.data?.statusMessage || 'Login failed'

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
