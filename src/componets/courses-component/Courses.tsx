import coursesArray from "../../array/courses-array.ts";
import Course from "../course-component/Course.tsx";
import "./courses.css"


const Courses = () => {
    return (
        <div className="grid">
            {coursesArray.map((course, index) =>
                (<Course key={index} course={course}/>))}
        </div>
    );
};

export default Courses;