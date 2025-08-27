function MyInput(id, type, placeholder) {
    const wapper = document.createElement("div");
    wapper.className = "input-wapper";

    const input = document.createElement("input")
    input.id = id;
    input.type = type;
    input.name = id;
    input.placeholder = placeholder;

    const img = document.createElement("img");
    img.src = iconUrl
    img.alt = iconUrl.split("/").pop();

    wapper.append(input, img);

    return wapper;
}

export {  MyInput }