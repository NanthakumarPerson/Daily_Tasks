// let messages = [];

// let totalLikes = 0;
// let totalReplies = 0;

// function addMessage()
// {
//     let name =
//     document.getElementById("user_name").value;

//     let message =
//     document.getElementById("message").value;

//     if(name === "" || message === "")
//     {
//         alert("Fill all fields");
//         return;
//     }

// messages.unshift({
//     name:name,
//     message:message,
//     likes:0,
//     replies:[],
//     time:"Just now"
// });

//     document.getElementById("user_name").value="";
//     document.getElementById("message").value="";

//     displayMessages();
// }
// // {likes:0, replies:[]}

// // [1,2,3,4,5]



// // [{
// //     name:"John",
// //     message:"Hello world",
// //     likes:1,
// //     replies:[],
// //     time:"Just now"
// // }
// // ,
// // {
// //     name:"Jane",
// //     message:"Hi there",
// //     likes:0,
// //     replies:[],
// //     time:"Just now"
// // }
// // ]
// // function likePost(index)
// // {
// //     messages[index].likes++;

// //     totalLikes++;

// //     displayMessages();
// // }

// function likePost(index)
// {
//     messages[index].likes++;
//     totalLikes++;
    
//     document.getElementById(index).innerText =
//     "👍 " + messages[index].likes;

//     document.getElementById("likeCount").innerText =
//     totalLikes + " likes";
// }

// function toggleReply(index)
// {
//     let box =
//     document.getElementById("replyBox-" + index);

//     if(box.style.display === "flex")
//     {
//         box.style.display = "none";
//     }
//     else
//     {
//         box.style.display = "flex";
//     }
// }

// function sendReply(index)
// {
//     let name =
//     document.getElementById("replyName-" + index)
//     .value;

//     let message =
//     document.getElementById("replyMessage-" + index)
//     .value;

//     if(name === "" || message === "")
//     {
//         alert("Fill reply fields");
//         return;
//     }

//     messages[index].replies.push({
//         name:name,
//         message:message
//     });

//     totalReplies++;

//     updateReplyUI(index, messages[index].replies);
// }
 
// function updateReplyUI(id, replies) {
//   const container = document.getElementById(`replyList-${id}`);
  
 
//   container.innerHTML = replies.map(r => `
//     <div class="reply">
//       <b>${r.name}</b><br>
//       ${r.message}
//     </div>
//   `).join("");
// }

// function displayMessages()
// {
//     let container =
//     document.getElementById("messages_container");

//     let search =
//     document.getElementById("search")
//     .value
//     .toLowerCase();

//     let sort =
//     document.getElementById("sort").value;

//     let temp=[...messages];
// // [1,2,3,4,5]
//     if(sort==="az")
//     {
//         temp.sort((a,b)=>
//         a.name.localeCompare(b.name));
//     }

//     if(sort==="za")
//     {
//         temp.sort((a,b)=>
//         b.name.localeCompare(a.name));
//     }

//     if(sort==="oldest")
//     {
//         temp.reverse();
//     }

//     container.innerHTML="";

//     document.getElementById("postCount")
//     .innerText=
//     messages.length + " posts";

    

//     document.getElementById("replyCount")
//     .innerText=
//     totalReplies + " replies";



//     temp.forEach((post,index)=>
//     {
//         let text=
//         (post.name + " " + post.message)
//         .toLowerCase();

//         if(text.includes(search))
//         {
//             container.innerHTML +=
//             `
//             <div class="message">

//                 <div class="messageHeader">
//                     <h3>${post.name}</h3>
//                     <span class="time">
//                         ${post.time}
//                     </span>
//                 </div>

//                 <p>${post.message}</p>

//                 <div class="actions">

//                     <button
//                         class="likeBtn"
//                         onclick="likePost(${index})"
                       
//                         id="${index}">

//                         👍 ${post.likes}

//                         </button>
                  
//                     <button
//                     onclick="toggleReply(${index})">
//                     Reply
//                     </button>

//                 </div>

//                 <div
//                 class="replyBox"
//                 id="replyBox-${index}"
//                 style="display:none;">

//                     <input
//                     id="replyName-${index}"
//                     placeholder="Name">

//                     <input
//                     id="replyMessage-${index}"
//                     placeholder="Reply...">

//                     <button
//                     onclick="sendReply(${index})">

//                         Send

//                     </button>

//                 </div>

               

//                 <div class="replyList"> 

//                 ${post.replies.map(reply => `
//                     <div class="reply">
//                         <strong>${reply.name}</strong>
//                         <p>${reply.message}</p>
//                     </div>
//                 `).join("")}

//                 </div>

//             </div>
//             `;
//         }
//     });
// }

// displayMessages();


let messages = [];

let totalLikes = 0;
let totalReplies = 0;

function addMessage()
{
    let name =
    document.getElementById("user_name").value;

    let message =
    document.getElementById("message").value;

    if(name === "" || message === "")
    {
        alert("Fill all fields");
        return;
    }

    messages.unshift({
        name: name,
        message: message,
        likes: 0,
        replies: [],
        time: "Just now"
    });

    document.getElementById("user_name").value = "";
    document.getElementById("message").value = "";

    displayMessages();
}

function likePost(index)
{
    messages[index].likes++;
    totalLikes++;

    document.getElementById(index).innerText =
    "👍 " + messages[index].likes;

    document.getElementById("likeCount").innerText =
    totalLikes + " likes";
}

function toggleReply(index)
{
    let box =
    document.getElementById("replyBox-" + index);

    if(box.style.display === "none" ||
       box.style.display === "")
    {
        box.style.display = "flex";
    }
    else
    {
        box.style.display = "none";
    }
}

function sendReply(index)
{
    let name =
    document.getElementById("replyName-" + index)
    .value;

    let message =
    document.getElementById("replyMessage-" + index)
    .value;

    if(name === "" || message === "")
    {
        alert("Fill reply fields");
        return;
    }

    messages[index].replies.push({
        name: name,
        message: message
    });

    totalReplies++;

    document.getElementById("replyCount")
    .innerText =
    totalReplies + " replies";

    updateReplyUI(index, messages[index].replies);

    document.getElementById("replyName-" + index)
    .value = "";

    document.getElementById("replyMessage-" + index)
    .value = "";
}

function updateReplyUI(index, replies)
{
    let container =
    document.getElementById("replyList-" + index);

        console.log(container);
    container.innerHTML =
    replies.map(reply => `
        <div class="reply">
            <strong>${reply.name}</strong>
            <p>${reply.message}</p>
        </div>
    `);
}

function displayMessages()
{
    let container =
    document.getElementById("messages_container");

    let search =
    document.getElementById("search")
    .value
    .toLowerCase();

    let sort =
    document.getElementById("sort").value;

    let temp = [...messages];

    if(sort === "az")
    {
        temp.sort((a,b) =>
        a.name.localeCompare(b.name));
    }

    if(sort === "za")
    {
        temp.sort((a,b) =>
        b.name.localeCompare(a.name));
    }

    if(sort === "oldest")
    {
        temp.reverse();
    }

    container.innerHTML = "";

    document.getElementById("postCount")
    .innerText =
    messages.length + " posts";

    document.getElementById("replyCount")
    .innerText =
    totalReplies + " replies";

    document.getElementById("likeCount")
    .innerText =
    totalLikes + " likes";

    temp.forEach((post,index) =>
    {
        let text =
        (post.name + " " + post.message)
        .toLowerCase();

        if(text.includes(search))
        {
            container.innerHTML +=
            `
            <div class="message">

                <div class="messageHeader">
                    <h3>${post.name}</h3>
                    <span class="time">
                        ${post.time}
                    </span>
                </div>

                <p>${post.message}</p>

                <div class="actions">

                    <button
                    class="likeBtn"
                    onclick="likePost(${index})"
                    id="${index}">
                        👍 ${post.likes}
                    </button>

                    <button
                    onclick="toggleReply(${index})">
                        Reply
                    </button>

                </div>

                <div
                class="replyBox"
                id="replyBox-${index}"
                style="display:none;">

                    <input
                    id="replyName-${index}"
                    placeholder="Name">

                    <input
                    id="replyMessage-${index}"
                    placeholder="Reply...">

                    <button
                    onclick="sendReply(${index})">
                        Send
                    </button>

                </div>

                <div
                class="replyList"
                id="replyList-${index}">

                    ${post.replies.map(reply => `
                        <div class="reply">
                            <strong>${reply.name}</strong>
                            <p>${reply.message}</p>
                        </div>
                    `).join("")}

                </div>

            </div>
            `;
        }
    });
}

displayMessages();