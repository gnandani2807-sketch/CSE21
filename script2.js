let complaints=JSON.parse(
  localStorage.getItem("complaints")||"[]"
);

const issue=document.getElementById("issue");
const category=document.getElementById("category");
const ai=document.getElementById("ai");

/* AI CATEGORY */

issue.oninput=()=>{

  if(category.value!="Auto")return;

  let x=issue.value.toLowerCase();
  let result="Maintenance";

  if(/fan|light|switch|electric/.test(x))
    result="Electrical";
  else if(/water|leak|tap|pipe/.test(x))
    result="Plumbing";
  else if(/wifi|internet|network/.test(x))
    result="Wi-Fi";
  else if(/clean|dust|garbage/.test(x))
    result="Cleaning";
  else if(/food|mess|meal/.test(x))
    result="Food";

  ai.innerText="🤖 AI Suggestion: "+result;
};


/* PHOTO PREVIEW */

document.getElementById("photo").onchange=e=>{
  let file=e.target.files[0];
  if(!file)return;

  let img=document.getElementById("preview");
  img.src=URL.createObjectURL(file);
  img.style.display="block";
};


/* SUBMIT */

document.getElementById("form").onsubmit=e=>{

  e.preventDefault();

  let text=issue.value.toLowerCase();
  let dept=category.value;

  if(dept=="Auto"){
    if(/fan|light|switch|electric/.test(text))
      dept="Electrical";
    else if(/water|leak|tap|pipe/.test(text))
      dept="Plumbing";
    else if(/wifi|internet|network/.test(text))
      dept="Wi-Fi";
    else if(/clean|dust|garbage/.test(text))
      dept="Cleaning";
    else if(/food|mess|meal/.test(text))
      dept="Food";
    else dept="Maintenance";
  }

  complaints.unshift({
    id:Date.now(),
    issue:issue.value,
    room:document.getElementById("room").value,
    department:dept,
    priority:document.getElementById("priority").value,
    status:"Pending",
    date:new Date().toLocaleDateString()
  });

  save();
  e.target.reset();
  document.getElementById("preview").style.display="none";
  ai.innerText="🤖 AI will suggest a department";

  alert("Complaint submitted successfully! ✅");
  render();
};


/* SAVE */

function save(){
  localStorage.setItem(
    "complaints",
    JSON.stringify(complaints)
  );
}


/* DISPLAY */

function render(){

  let search=document.getElementById("search")
    .value.toLowerCase();

  let filter=document.getElementById("filter").value;

  let data=complaints.filter(c=>
    (c.issue.toLowerCase().includes(search)||
     c.room.includes(search))&&
    (filter=="All"||c.status==filter)
  );

  document.getElementById("list").innerHTML=
    data.length?data.map(c=>`

    <div class="complaint">

      <div class="complaint-top">

        <div>
          <h3>${icon(c.department)} ${c.issue}</h3>
          <p>🏠 Room ${c.room} • ${c.department}</p>
          <p>📅 ${c.date} • Priority: ${c.priority}</p>
        </div>

        <span class="badge ${c.status.toLowerCase()}">
          ${c.status}
        </span>

      </div>

      <button onclick="status(${c.id})">
        🔄 Update Status
      </button>

    </div>

  `).join(""):"<div class='complaint'>📭 No complaints found.</div>";

  stats();
}


/* ICON */

function icon(x){
  return {
    Electrical:"⚡",
    Plumbing:"🚰",
    Cleaning:"🧹",
    "Wi-Fi":"📶",
    Food:"🍱",
    Maintenance:"🔧"
  }[x]||"🛠️";
}


/* STATUS */

function status(id){

  let c=complaints.find(x=>x.id==id);

  c.status=
    c.status=="Pending"?"Ongoing":
    c.status=="Ongoing"?"Solved":"Pending";

  save();
  render();
}


/* STATS */

function stats(){

  let count=x=>
    complaints.filter(c=>c.status==x).length;

  document.getElementById("pending").innerText=count("Pending");
  document.getElementById("ongoing").innerText=count("Ongoing");
  document.getElementById("solved").innerText=count("Solved");
  document.getElementById("total").innerText=complaints.length;
}


/* SEARCH */

document.getElementById("search").oninput=render;
document.getElementById("filter").onchange=render;


/* PROFILE EDIT */

function editProfile(){

  document.getElementById("editBox").style.display="block";

  newName.value=name.innerText;
  newRoom.value=profileRoom.innerText;
  newEmail.value=email.innerText;
}


function saveProfile(){

  if(!newName.value||!newRoom.value||!newEmail.value){
    alert("Please fill all fields!");
    return;
  }

  name.innerText=newName.value;
  profileRoom.innerText=newRoom.value;
  email.innerText=newEmail.value;

  localStorage.setItem("name",newName.value);
  localStorage.setItem("room",newRoom.value);
  localStorage.setItem("email",newEmail.value);

  closeEdit();
  alert("Profile updated! ✅");
}


function closeEdit(){
  document.getElementById("editBox").style.display="none";
}


/* PROFILE PHOTO */

document.getElementById("profilePhoto").onchange=e=>{

  let file=e.target.files[0];
  if(!file)return;

  let reader=new FileReader();

  reader.onload=()=>{
    profileImg.src=reader.result;
    localStorage.setItem("profileImg",reader.result);
  };

  reader.readAsDataURL(file);
};


/* LOAD PROFILE */

function loadProfile(){

  if(localStorage.getItem("name"))
    name.innerText=localStorage.getItem("name");

  if(localStorage.getItem("room"))
    profileRoom.innerText=localStorage.getItem("room");

  if(localStorage.getItem("email"))
    email.innerText=localStorage.getItem("email");

  if(localStorage.getItem("profileImg"))
    profileImg.src=localStorage.getItem("profileImg");
}


/* DARK MODE */

function darkMode(){
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "dark",
    document.body.classList.contains("dark")
  );
}

if(localStorage.getItem("dark")=="true")
  document.body.classList.add("dark");


/* START */

loadProfile();
render();