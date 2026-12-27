"use strict";
const form = document.getElementById("student-form");
const button = document.getElementById("predict");
const sampleButton = document.getElementById("sample");
const resetButton = document.getElementById("reset");
const errorBox = document.getElementById("error");
const status = document.getElementById("status");
const ring = document.getElementById("ring");
const ringValue = document.getElementById("ring-value");
const passValue = document.getElementById("pass-value");
const failValue = document.getElementById("fail-value");
const barPass = document.getElementById("bar-pass");
const barFail = document.getElementById("bar-fail");
const classValue = document.getElementById("class-value");
const resultCopy = document.getElementById("result-copy");
const buttonText = document.getElementById("button-text");
const numericFields = ["attendance_percentage","weekly_study_hours","previous_exam_score","assignment_completion_percentage","quiz_average_score","practice_tests_completed"];
const categoricalFields = ["revision_frequency","class_participation","help_seeking","study_method"];
const example = {attendance_percentage:85,weekly_study_hours:15,previous_exam_score:70,assignment_completion_percentage:90,quiz_average_score:75,practice_tests_completed:5,revision_frequency:"Daily",class_participation:"High",help_seeking:"Sometimes",study_method:"Mixed"};
const format = value => Number(value).toFixed(2).replace(/\.00$/,"")+"%";
let busy = false;
let hasResult = false;
function setStatus(text,state){status.textContent=text;status.dataset.state=state;}
function clearError(){errorBox.textContent="";errorBox.classList.remove("visible");}
function showError(message){errorBox.textContent=message;errorBox.classList.add("visible");}
function resetResult(text="Awaiting input"){
  hasResult=false;
  ring.style.setProperty("--p",0);
  ringValue.textContent="—";
  passValue.textContent="—";
  failValue.textContent="—";
  barPass.style.width="0%";
  barFail.style.width="0%";
  classValue.textContent="—";
  setStatus(text,"idle");
  resultCopy.textContent="Complete the profile and select Predict performance to get a new estimate from the trained model.";
}
function renderPrediction(prediction){
  const pass = prediction?.pass_probability;
  const fail = prediction?.fail_probability;
  const predictedClass = prediction?.predicted_result;
  if(typeof pass!=="number"||typeof fail!=="number"||!Number.isFinite(pass)||!Number.isFinite(fail)||pass<0||pass>100||fail<0||fail>100||Math.abs(pass+fail-100)>0.15||!["Pass","Fail"].includes(predictedClass)){
    throw new Error("The API returned an unexpected prediction format.");
  }
  hasResult=true;
  ring.style.setProperty("--p",pass);
  ringValue.textContent=format(pass);
  passValue.textContent=format(pass);
  failValue.textContent=format(fail);
  barPass.style.width=pass+"%";
  barFail.style.width=fail+"%";
  classValue.textContent=predictedClass;
  setStatus("Prediction ready","ready");
  resultCopy.textContent="These percentages are estimates from the trained model for the submitted profile. They are not a guarantee of a future exam result.";
}
function setBusy(value){
  busy=value;
  button.disabled=value;
  sampleButton.disabled=value;
  resetButton.disabled=value;
  for(const element of form.querySelectorAll("input,select"))element.disabled=value;
  button.setAttribute("aria-busy",String(value));
  buttonText.textContent=value?"Calculating…":"Predict performance";
}
function formatApiError(body,statusCode){
  if(Array.isArray(body?.detail)){
    const parts=body.detail.map(item=>{const key=item.loc?.at(-1);return key?key.replaceAll("_"," ")+": "+item.msg:item.msg;}).filter(Boolean);
    if(parts.length)return parts.join(" • ");
  }
  if(typeof body?.detail==="string")return body.detail;
  return "Prediction request failed (HTTP "+statusCode+").";
}
sampleButton.addEventListener("click",()=>{
  clearError();
  for(const [key,value] of Object.entries(example))form.elements.namedItem(key).value=String(value);
  resetResult("Example loaded");
});
form.addEventListener("reset",()=>{clearError();resetResult();});
form.addEventListener("input",()=>{clearError();if(hasResult)resetResult("Profile changed");});
form.addEventListener("submit",async event=>{
  event.preventDefault();
  if(busy||!form.reportValidity())return;
  clearError();
  if(location.protocol==="file:"){
    showError("Open this page through your running FastAPI server, not as a local HTML file.");
    return;
  }
  const payload={};
  for(const key of numericFields)payload[key]=Number(form.elements.namedItem(key).value);
  for(const key of categoricalFields)payload[key]=form.elements.namedItem(key).value;
  resetResult("Calculating");
  setStatus("Calculating","working");
  resultCopy.textContent="Waiting for the model's response…";
  setBusy(true);
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),20000);
  try{
    const response=await fetch("/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:controller.signal});
    let body;
    try{body=await response.json();}catch{throw new Error("The server did not return a JSON response. Verify the FastAPI /predict endpoint.");}
    if(!response.ok)throw new Error(formatApiError(body,response.status));
    renderPrediction(body.prediction ?? body);
    if(window.matchMedia("(max-width:760px)").matches)document.getElementById("result").scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
  }catch(error){
    resetResult("Not available");
    showError(error.name==="AbortError"?"The request timed out. Please try again.":error.name==="TypeError"?"Cannot reach FastAPI. Make sure your server is running.":error.message);
    resultCopy.textContent="No prediction was returned. Review the error and try again.";
  }finally{
    clearTimeout(timeout);
    setBusy(false);
  }
});
