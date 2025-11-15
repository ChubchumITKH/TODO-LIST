
   const boxContainer = document.querySelector(".box-container");
   const counter = document.querySelector(".counter");
   const btnclearAll = document.querySelector(".btn-clearall");

   document.addEventListener("DOMContentLoaded", function() {
        const ul = document.querySelector(".list");
        const btnAdd = document.querySelector(".btn-add");

        btnAdd.addEventListener("click", addTask);
        ul.addEventListener("click", clearTask);
        btnclearAll.addEventListener("click", clearallTask);
        displayData()
        heandleData();
        countTask();
   })

   function addTask(event) {
        event.preventDefault();
        const ul = document.querySelector(".list");
        const li = document.createElement("li");
        const input = document.querySelector("input");

        const showTask = input.value.trim();
        if(!showTask) {
            alert("Please add text and try again ✍️");
        }
        else {
            li.className = "w-full relative flex justify-between items-center bg-[#D5E8E2] rounded-[5px] border-2 border-[gainsboro] px-[8px] py-[10px] text-[20px] list-none";
            ul.appendChild(li);
            li.innerHTML = `
                <input class="checkbox w-[17px] h-[17px] border-2 border-[#3AD73A] accent-[#0c9a4c]" type="checkbox">
                <p class="absolute left-[50px] font-medium text-[#47484F] font-serif">${input.value}</p>
                <i class="text-red-600 fa-solid fa-circle-xmark"></i>
            `
        }
        input.value = "";
        countTask();
        heandleData();
        displayData();
   }

   function clearTask(event) {
        if(event.target.tagName.toLowerCase() === "i") {
            event.target.parentElement.remove();
        }
        if(event.target.tagName.toLowerCase() === "input" && event.target.type === "checkbox") {
            const paragrap = event.target.parentElement.querySelector("p");
            paragrap.classList.toggle("line-through");
            paragrap.classList.toggle("text-gray-400");
            paragrap.classList.toggle("italic");
        } 
        countTask();
        heandleData();
        displayData();
   }

   function clearallTask() {
        const ul = document.querySelector(".list");
        ul.innerHTML = "";
        countTask()
        heandleData();
        displayData();
   }

   function countTask() {
        const count = document.querySelector(".list").childElementCount;
        counter.textContent = `There ${count > 1 ? "are" : "is"} ${count < 1 ? "no such" : count} 
                            task${count > 1 ? "s" : ""} ${count < 1 ? "!" : "."}`
        heandleData()    
        displayData();                   
   }

   function heandleData() {
        const ul = document.querySelector(".list");
        const listChecked = ul.querySelectorAll('input[type="checkbox"]');

        listChecked.forEach(checkbox => {
            if(checkbox.checked) {
                checkbox.setAttribute("checked", "checked");
            }
            else {
                checkbox.removeAttribute("checked");
            }
        })
        localStorage.setItem("data" , ul.innerHTML);
   }

   function displayData() {
        const ul = document.querySelector(".list");
        ul.innerHTML = localStorage.getItem("data");
   }