import axios from "./AxiosConfig";

class UserService {

    // Kullanıcı kaydı
    async signup( tckno, firstName, lastName, email, password ) {
        try {
            const response = await axios.post("/user/signup", {
                password: password,
                email: email,
                first_name: firstName,
                last_name: lastName,
                tckno : tckno,
            });
            return response.data;  
        } catch (error) {
            throw error; 
        }
    }

    // Kullanıcı girişi
    async login(email, password) {
        try {
            const response = await axios.post("/user/login", { 
                email: email,
                password: password,
            });
            return response.data; 
        } catch (error) {
            throw error; 
        }
    }
    
    async getUserinfo() {
        try {
            const response = await axios.post("/user/self" , {});
            return response.data; 
        } catch (error) {
            throw error; 
        }
    }

    
    async logout() {
        try {
            await axios.post('/user/logout',{});
            console.log("logged out")
        } catch (error) {
            throw error;
        }
    }
    
    
    async getOtherUser(userid) {
        try {
            const response = await axios.post("/user/other",{
                user_id : userid
            });
            return response.data; 
        } catch (error) {
            throw error; 
        }
    }
    
    /* async update(nabout,nfirstname,nlastname,nphone,epassword,npassword,npicurl) {
        try {
            console.log(nabout,
                    "name" ,nfirstname,
                    "surname" ,nlastname,
                    "phone" ,nphone,
                    "pass", epassword,
                    "new pass",npassword,
                    "pic" ,npicurl  )
            const response = await axios.post("/user/update",{
                    about: nabout,
                    "first-name": nfirstname,
                    "last-name": nlastname,
                    phone: nphone,
                    password: epassword,
                    "new-password": npassword,
                    profile_pic:  npicurl,   
            });
            return response.data; 
        } catch (error) {
            throw error; 
        }
    } */
    
    
}

export default new UserService();

/*     
    async refresh() {
        try {
            await axios.post("/refresh", {});
        } catch (error) {
            throw error; 
        }
    } 
*/