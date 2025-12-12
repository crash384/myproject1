document.getElementById('myButton').addEventListener('click', function() {
    const image = document.getElementById('myImage');
    if (image.src.includes('side.jpg')) {
        image.src = 'front.jpg';  
    } else {
        image.src = 'front.jpg';
    }

    alert("You clicked the button!");
});
