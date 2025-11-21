const calculateCircleArea = (event) =>{
    event.preventDefault();
    const radius = Number(document.getElementById("iRadius").value);
    const resultCircle = document.getElementById("resCircle");
    resultCircle.value = Math.PI * Math.pow(radius,2);
}

const calculateTriangleArea = (event) =>{
    event.preventDefault();
    const base = Number(document.getElementById("iBase").value);
    const vHeight = Number(document.getElementById("iVHeight").value);
    const triangleAreaResult = document.getElementById("resTriangle");
    triangleAreaResult.value = (base*vHeight)/2;
}

const calculateSquareArea = (event) =>{
    event.preventDefault();
    const side = Number(document.getElementById("iSide").value);
    const resultSquare = document.getElementById("resSquare");
    resultSquare.value = Math.round(side*side);
}

const calculateRectangleArea = (event) =>{
    event.preventDefault();
    const width = Number(document.getElementById("iWidth").value);
    const height = Number(document.getElementById("iHeight").value);
    const resRectangle = document.getElementById("resRectangle");
    resRectangle.value = Math.round(width*height);
}