//step1: define async getUser() function
async function getUser() {
    const userDiv = document.getElementById("userInfo");
    userDiv.innerHTML = "Loading User data from API..."

    try {
        //step2: Fetch data asynchronously from any sample API / fake API
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        //step3: checking if response is ok

        if (!response.ok)
            throw new Error(" Network response was not ok");

        //step4: convert response to JSON
        const user = await response.json();
        //step5: update UI with fetched data
        userDiv.innerHTML = `
<h3>USER INFO:</h3>
<P><strong>Name: </strong>${user.name}</P>
<P><strong>Email: </strong>${user.email}</P>`;
        //step6: handle errors
    }
    catch (error) {
        userDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`
    }
}
