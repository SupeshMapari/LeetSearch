document.addEventListener('DOMContentLoaded',function(){
    const searchButton =document.getElementById("searchbtn");
    const usernameInput =document.getElementById("username");
    const statsContainer =document.querySelector(".stats");
    const easyProgressCircle =document.querySelector(".easy-prog");
    const mediumProgressCircle =document.querySelector(".medium-prog");
    const hardProgressCircle =document.querySelector(".hard-prog");
    const easyLabel =document.getElementById("easy-label");
    const mediumLabel =document.getElementById("medium-label");
    const hardLabel =document.getElementById("hard-label");
    const cardStatContainer =document.querySelector(".stats-cards");

    function validateUsername(username) {
        // Regex rule
        let pattern = /^[A-Za-z][A-Za-z0-9_]{2,14}$/;
        if (pattern.test(username)) {
            return true;
        } else {
            alert("Invalid Username !!!");
        }
    }

    async function fetchUserDetails(username){
        const url ='https://leetcode-stats-api.herokuapp.com/'+username;
        try{
            searchButton.textContent="Searching...";
            searchButton.disabled=true;

            const responce= await fetch(url);
            if(!responce.ok){
                throw new Error("User Not Found");
            }
            const data=await responce.json();
            console.log("Data :",data);

            displayUserdata(data);
            
        }
        catch(error){
            alert(error.message)

        }
        finally{
            searchButton.textContent="Search";
            searchButton.disabled=false;


        }
    }

    function updateProgress(solved,total,label,circle){
        const perc =(solved/total)*100;
        circle.style.setProperty('--progress-degree',`${perc}%`);
        label.textContent=`${solved}/${total}`;
        label.style.fontWeight="bold";
        label.style.color='#000'
    }

    function displayUserdata(data){
        const totalQues=data.totalQuestions;
        const totaleasyQues=data.totalEasy;
        const totalmediumQues=data.totalMedium;
        const totalhardQues=data.totalHard;
        
        const totalSolved=data.totalSolved;
        const easySolved=data.easySolved;
        const mediumSolved=data.mediumSolved;
        const hardSolved=data.hardSolved;

        updateProgress(easySolved,totaleasyQues,easyLabel,easyProgressCircle);
        updateProgress(mediumSolved,totalmediumQues,mediumLabel,mediumProgressCircle);
        updateProgress(hardSolved,totalhardQues,hardLabel,hardProgressCircle);


        const carddata = [
            { label: "Acceptance Rate", value: data.acceptanceRate },
            { label: "Contribution Points", value: data.contributionPoints },
            { label: "Ranking", value: data.ranking },
            { label: "Total Question Solved", value: data.totalSolved }
        ];
        
        cardStatContainer.innerHTML = carddata
            .map(item => {
                return `
                    <div class="card">
                        <h3>${item.label}</h3>
                        <p>${item.value}</p>
                    </div>
                `;
            })
            .join("");
        
        
        
    }

    searchButton.addEventListener("click",()=>{
        const username =usernameInput.value;
        if(validateUsername(username)){
            fetchUserDetails(username);
        }        

    })
})