import type {FC} from "react";
import type {ICourse} from "../../models/course.tsx";
import "./course.css"

interface CourseProps {
    course: ICourse;
}

const Course: FC<CourseProps> = ({course}) => {
    return (
        <div className="course-card">
            <h2>{course.title}</h2>
            <p> Кількість місяців: {course.monthDuration} </p>
            <p>Кількість годин: {course.hourDuration}</p>
            <h2>Модулі:</h2>
            <ul>
                {course.modules.map((module, index) => (
                    <li key={index}>
                        {module}
                    </li>
                ))}

            </ul>


        </div>
    );
};

export default Course;