const lists = document.querySelectorAll("#list");
const rightBox = document.getElementById("right");
const leftBox = document.getElementById("left");

lists.forEach((list) => {
    list.addEventListener("dragstart", (e) => {
        let select = e.target;
        console.log(select);

        // drop the file right box
        rightBox.addEventListener("dragover", (e) => {
            e.preventDefault();
        });
        rightBox.addEventListener("drop", (e) => {
            rightBox.appendChild(select);
            select = null;
        });

        // drop the file left box
        leftBox.addEventListener("dragover", (e) => {
            e.preventDefault();
        });
        leftBox.addEventListener("drop", (e) => {
            leftBox.appendChild(select);
            select = null;
        });
    });
});
