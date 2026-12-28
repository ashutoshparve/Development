

async function getDashboard(){
    try{
        const [user, posts, followers]= await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1"),
            fetch("https://jsonplaceholder.typicode.com/posts?userId=1"),
            fetch("https://jsonplaceholder.typicode.com/users")
        ])

        let userdata= await user.json();
        let postsdata= await posts.json();
        let followersData= await followers.json();


        console.log(userdata);
        console.log(postsdata);
        console.log(followersData);
    }

    catch (error){
        console.log("error:",error)
    }
} 
getDashboard()