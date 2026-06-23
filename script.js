let assignments = [];

function addAssignment() {
  let title = document.getElementById("title").value;
  let subject = document.getElementById("subject").value;
  let date = document.getElementById("date").value;

  if(title==="" || subject==="" || date===""){
    alert("Fill all fields");
    return;
  }

  assignments.push({
    title,
    subject,
    date,
    status:"Pending"
  });

  document.getElementById("title").value="";
  document.getElementById("subject").value="";
  document.getElementById("date").value="";

  displayAssignments();
}

function displayAssignments(){

  let body=document.getElementById("tableBody");
  body.innerHTML="";

  let submitted=0;
  let pending=0;
  let late=0;

  assignments.forEach((a,index)=>{

    if(a.status==="Submitted") submitted++;
    else if(a.status==="Pending") pending++;
    else late++;

    body.innerHTML+=`
      <tr>
        <td>${a.title}</td>
        <td>${a.subject}</td>
        <td>${a.date}</td>
        <td>
          <select onchange="changeStatus(${index},this.value)">
            <option ${a.status==="Pending"?"selected":""}>Pending</option>
            <option ${a.status==="Submitted"?"selected":""}>Submitted</option>
            <option ${a.status==="Late"?"selected":""}>Late</option>
          </select>
        </td>
      </tr>`;
  });

  document.getElementById("submitted").textContent=submitted;
  document.getElementById("pending").textContent=pending;
  document.getElementById("late").textContent=late;
}

function changeStatus(index,status){
  assignments[index].status=status;
  displayAssignments();
}