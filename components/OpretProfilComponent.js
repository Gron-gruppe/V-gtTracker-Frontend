app.component('opret-profil', {
template:
/*html*/
`<div class="container mt-5">
        <div class="card mx-auto p-4 shadow" style="max-width: 400px;">
            <h2 class="text-center mb-4">Opret Profil</h2>
            <div class="mb-3">
                <label class="form">Profilnavn</label>
                <input class="form-control"
                type="text"
                v-model="Username">
            </div>
        <div class="mb-3">
            <label class="form-label">email</label>
            <input class="form-control"
            type="email" v-model="Email">
        </div>
            <div class="mb-3">
                <label class="form-label">password</label>
                <input class="form-control"
                type="password" v-model="Password">
            </div>
            <div class="mb-3">
                <label class="form-label">genskriv password</label>
                <input class="form-control"
                type="password" v-model="CheckPassword">

            </div>
              <button class="btn btn-primary w-100"
            @click="CreateUser"> opret profil
        </button>
        </div>
    </div>
`,
data(){
        return {
            Username:'',
            Email:'',
            Password:'',
            CheckPassword:''
        }
    },
    methods: {
        CreateUser(){
            if(this.Password != this.CheckPassword){
                return 'kodeord matcher ikke'
            }

            axios
            .post('https://weightapplication-eqbtc9cmajh8dsdt.swedencentral-01.azurewebsites.net/api/User/CreateUser',{
                id: 0,
                name: this.Username,
                email: this.Email,
                password: this.Password
            })
            .then(response => {
                console.log(response.status)
                this.Username="",
                this.Email="",
                this.Password="",
                this.CheckPassword=""
                
                this.$GoToPage('index.html') 
            })
            
        }
    }
})