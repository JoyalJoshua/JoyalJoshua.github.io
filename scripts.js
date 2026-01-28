window.onload = function () {
    document.getElementById("btn").onclick = function () {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        let text = document.getElementById("textInput").value;

        if (text.trim() === "") {
            alert("Please enter some text!");
            return;
        }

        doc.text(text, 10, 10);
        doc.save("myfile.pdf");
    }
}

