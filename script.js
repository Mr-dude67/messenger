// cursor things

// const boody = document.querySelector('body');
// const cursor = document.getElementById('cursor');

// document.addEventListener("mousemove", (e) => {
	
	// cursor.style.left = e.clientX + "px";
	// cursor.style.top = e.clientY + "px"; REMOVING ALL THIS FOR NOW AS IT BREAKS WITH SOME FEATURES
	
// });

// window.onmousedown = () => { cursor.style.width = '25px'; cursor.style.height = '25px'; };
// window.onmouseup = () => { cursor.style.width = '20px'; cursor.style.height = '20px'; };


// message system

const client = supabase.createClient(
	"https://bffpswbhxvwrujdsffhf.supabase.co/",
	"sb_publishable_Q2QgS_jZudY0c4g8ANqWyQ_hGp7ijxa"
); 

const channel = client.channel("room-1", { config: { broadcast: { self: true } } });
// just adding service so i dont have to change anything 
const service = {
	onmessage: null,
	send: (msg) => channel.send({ type: "broadcast", event: "msg", payload: msg })
};

channel.on("broadcast", { event:"msg" }, (message) => {
	if (service.onmessage) {
		service.onmessage({ data: message.payload });
	}
}).subscribe();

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
		if (!file.type === "image/gif") {
			const img = await createImageBitmap(file);
			const scale = Math.min(300 / img.width, 300 / img.height, 1);
		
			const canvas = document.createElement('canvas');
			canvas.width = img.width * scale;
			canvas.height = img.height * scale;
			canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
		
			const b64Image = canvas.toDataURL('image/webp', 0.8);
			service.send(userSpan.outerHTML + ': ' + `<img src="${b64Image}" />`);
		} else {
			const reader = new FileReader();
			reader.onload = () => {
				const b64Gif = reader.result
				service.send(userSpan.outerHTML + ': ' + `<img src="${b64Gif}" />`);
			};
			reader.readAsDataURL(file)
		}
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
