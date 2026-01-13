export const getCourses = (req, res) => {
    const courses = [
        { id: 'mathematics', name: 'Mathematics' },
        { id: 'physics', name: 'Physics' },
        { id: 'chemistry', name: 'Chemistry' },
        { id: 'biology', name: 'Biology' },
        { id: 'english', name: 'English' },
        { id: 'economics', name: 'Economics' },
        { id: 'computer_science', name: 'Computer Science' },
    ];

    res.send(courses);
};
