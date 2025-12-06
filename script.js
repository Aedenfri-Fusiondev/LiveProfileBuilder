document.getElementById("s").onclick = function () {
      let Name = document.getElementById("in1").value;
      let Img = document.getElementById("in2").value;
      let Bio = document.getElementById("in3").value;

      document.getElementById("name").innerText = Name || "No Name";
      document.getElementById("image").src = Img || "";
      document.getElementById("bio").innerText = Bio || "No Bio";

      document.getElementById("image").style.border = "3px solid #ff4f8b";
    };