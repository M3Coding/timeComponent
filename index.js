const date = new Date();

const hour = date.getHours()
const min = date.getMinutes()

const time = `${hour}:${min}`

const timeOfDay = (time) => {
    if(time < 12){
        console.log("Good Morning")
    } else if (time >= 12 && time < 18) {
        console.log("Good Afternoon")
    } else {
        console.log("Good Evening")
    }

}
console.log(time);

timeOfDay(hour);
