// cursor things

const boody = document.querySelector('body');
const cursor = document.getElementById('cursor');

document.addEventListener("mousemove", (e) => {
	
	cursor.style.left = e.clientX + "px";
	cursor.style.top = e.clientY + "px";
	
});

window.onmousedown = () => { cursor.style.width = '25px'; cursor.style.height = '25px'; };
window.onmouseup = () => { cursor.style.width = '20px'; cursor.style.height = '20px'; };


// message system

const service = new WebSocket("wss://free.blr2.piesocket.com/v3/1?api_key=yo3iC0MgCTn4bZJ7Tk7qaCZKni21BsEXjU86Xdf0&notify_self=");

const messageBox = document.getElementById("message-box");

const input = document.getElementById('input');

const userName = document.getElementById("username");

userName.value = localStorage.getItem("username") ?? 'Anonymous' + Math.floor(Math.random() * 200);

userName.addEventListener('input', (event) => {
	localStorage.setItem("username", userName.value)	
});

const userSpan = document.createElement("span");
userSpan.textContent = userName.value;
userSpan.style.color = localStorage.getItem("userSpanColor") ?? 'black';
userName.style.color = localStorage.getItem("userSpanColor") ?? 'black';	

// Colored Text

function colorName(color) {
	
	userSpan.textContent = userName.value;
	userSpan.style.color = color;
	userName.style.color = color;
	localStorage.setItem("userSpanColor", userSpan.style.color);
	
};

const imageInput = document.getElementById("imageInput");

imageInput.addEventListener('change', async (event) => {
	
	const file = event.target.files[0];
	
	if (file) { // downscallingoing cuz it was slow without
		const img = await createImageBitmap(file);
		const scale = Math.min(300 / img.width, 300 / img.height, 1);
		
		const canvas = document.createElement('canvas');
		canvas.width = img.width * scale;
		canvas.height = img.height * scale;
		canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
		
		const b64Image = canvas.toDataURL('image/webp', 0.8);
		service.send(userSpan.outerHTML + ': ' + `<img src="${b64Image}"></img>`);	
	}
});

// will work on video at some point

// Sending Text

function input_msg() {
	userSpan.textContent = userName.value;
	if (input.innerHTML.trim()) {
		service.send(userSpan.outerHTML + ': ' + input.textContent);
	}
	input.textContent = '';
};


// this is js for tests

service.onopen = () => { 
	// console.log("works"); tests
	// service.send("Test message connection"); tests
};


service.onmessage = (msg) => {
	messageBox.insertAdjacentHTML('beforeend', msg.data + '\n');
};


// pressing enter to send a message 

input.addEventListener("keydown", (e) => {
	if (event.key === "Enter") {
		event.preventDefault();
		input_msg()
	}
});


// Emoji system

const emojiBox = document.getElementById("emoji-box");

function smileyInsert() {
	input.innerHTML = input.innerHTML + '😀';
}

function poopInsert() {
	input.innerHTML = input.innerHTML + '💩';
}
