"use strict";

class Course {
    constructor(data) {
        this.id = Course.cleanText(data.id);
        this.title = Course.cleanText(data.title);
        this.department = Course.cleanText(data.department);
        this.level = Course.cleanNumber(data.level);
        this.credits = Course.cleanNumber(data.credits);
        this.instructor = Course.cleanText(data.instructor);
        this.description = Course.cleanText(data.description);
        this.semester = Course.cleanText(data.semester);
    }

    static cleanText(value) {
        return typeof value === "string" && value.trim() ? value.trim() : "Not provided";
    }

    static cleanNumber(value) {
        if (typeof value !== "number" && typeof value !== "string") {
            return null;
        }
        if (typeof value === "string" && value.trim() === "") {
            return null;
        }
        const number = Number(value);
        return Number.isFinite(number) && number >= 0 ? number : null;
    }

    getSummary() {
        return `${this.id} - ${this.title}`;
    }

    getDetails() {
        return [
            ["ID", this.id],
            ["Title", this.title],
            ["Department", this.department],
            ["Level", this.level ?? "Not provided"],
            ["Credits", this.credits ?? "Not provided"],
            ["Instructor", this.instructor],
            ["Semester", this.semester],
            ["Description", this.description]
        ];
    }
}

const fileInput = document.getElementById("course-file");
const loadStatus = document.getElementById("load-status");
const errorMessage = document.getElementById("error-message");
const controls = document.getElementById("course-controls");
const sortBy = document.getElementById("sort-by");
const sortOrder = document.getElementById("sort-order");
const courseList = document.getElementById("course-list");
const resultCount = document.getElementById("result-count");
const courseDetails = document.getElementById("course-details");
const filterFields = ["department", "level", "credits", "semester"];
const filterMenus = {};
for (const field of filterFields) {
    filterMenus[field] = document.getElementById(`${field}-filter`);
}

let courses = [];
let selectedCourse = null;

// A numeric key compares years first, then seasons within the same year.
function getSemesterKey(semester) {
    const match = /^(Winter|Spring|Summer|Fall) (\d{4})$/.exec(semester);
    if (!match) {
        return null;
    }
    const seasons = { Winter: 0, Spring: 1, Summer: 2, Fall: 3 };
    return Number(match[2]) * 4 + seasons[match[1]];
}

function compareSemesters(first, second) {
    const firstKey = getSemesterKey(first);
    const secondKey = getSemesterKey(second);
    if (firstKey === null && secondKey === null) return 0;
    if (firstKey === null) return 1;
    if (secondKey === null) return -1;
    return firstKey - secondKey;
}

function populateFilters() {
    for (const field of filterFields) {
        const menu = filterMenus[field];
        // Keep the initial "All" option and derive every other option from the file.
        menu.length = 1;
        menu.value = "";
        const values = [...new Set(courses.map(course => course[field]))];
        values.sort((first, second) => {
            if (first === null) return second === null ? 0 : 1;
            if (second === null) return -1;
            if (field === "semester") return compareSemesters(first, second);
            if (typeof first === "number") return first - second;
            return first.localeCompare(second);
        });
        for (const value of values) {
            const option = document.createElement("option");
            option.value = JSON.stringify(value);
            option.textContent = value ?? "Not provided";
            menu.appendChild(option);
        }
    }
}

function compareCourses(first, second) {
    const field = sortBy.value;
    const direction = sortOrder.value === "ascending" ? 1 : -1;
    if (field === "semester") {
        // Missing or invalid semesters stay at the end in either direction.
        if (getSemesterKey(first.semester) === null || getSemesterKey(second.semester) === null) {
            return compareSemesters(first.semester, second.semester);
        }
        return compareSemesters(first.semester, second.semester) * direction;
    }
    return first[field].localeCompare(second[field], undefined, {
        numeric: true,
        sensitivity: "base"
    }) * direction;
}

function showCourseDetails() {
    courseDetails.replaceChildren();
    if (selectedCourse === null) {
        const message = document.createElement("p");
        message.textContent = "Select a course to see its details.";
        courseDetails.appendChild(message);
        return;
    }
    const heading = document.createElement("h3");
    heading.textContent = selectedCourse.title;
    const details = document.createElement("dl");
    for (const [label, value] of selectedCourse.getDetails()) {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = value;
        details.append(term, description);
    }
    courseDetails.append(heading, details);
}

function renderCourses() {
    const visibleCourses = courses.filter(course => {
        return filterFields.every(field => {
            const selectedValue = filterMenus[field].value;
            return selectedValue === "" || JSON.stringify(course[field]) === selectedValue;
        });
    });
    visibleCourses.sort(compareCourses);

    if (!visibleCourses.includes(selectedCourse)) {
        selectedCourse = null;
    }
    resultCount.textContent = `Showing ${visibleCourses.length} of ${courses.length} courses.`;
    courseList.replaceChildren();
    if (visibleCourses.length === 0) {
        resultCount.textContent += courses.length === 0
            ? " This file contains no courses."
            : " No courses match these filters. Try clearing a filter.";
    }

    for (const course of visibleCourses) {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "course-button";
        button.setAttribute("aria-pressed", String(course === selectedCourse));
        const title = document.createElement("strong");
        title.textContent = course.getSummary();
        const metadata = document.createElement("span");
        metadata.textContent = `${course.department} | ${course.semester}`;
        button.append(title, metadata);
        button.addEventListener("click", () => {
            selectedCourse = course;
            for (const courseButton of courseList.querySelectorAll("button")) {
                courseButton.setAttribute("aria-pressed", String(courseButton === button));
            }
            showCourseDetails();
        });
        item.appendChild(button);
        courseList.appendChild(item);
    }
    showCourseDetails();
}

async function loadCourses() {
    const file = fileInput.files[0];
    if (!file) return;

    errorMessage.hidden = true;
    loadStatus.textContent = "Loading courses...";
    fileInput.disabled = true;
    try {
        const text = await file.text();
        if (text.trim() === "") {
            throw new Error("The file is empty. Choose a JSON file containing an array of courses.");
        }
        let data;
        try {
            data = JSON.parse(text);
        } catch {
            throw new Error("The file is not valid JSON. Check its formatting and try again.");
        }
        if (!Array.isArray(data)) {
            throw new Error("Course data must be an array of course objects, enclosed in [ ].");
        }
        const validEntries = data.filter(entry => {
            return entry !== null && typeof entry === "object" && !Array.isArray(entry);
        });
        if (data.length > 0 && validEntries.length === 0) {
            throw new Error("The array contains no course objects. Each course must be an object enclosed in { }.");
        }

        courses = validEntries.map(entry => new Course(entry));
        selectedCourse = null;
        populateFilters();
        sortBy.value = "title";
        sortOrder.value = "ascending";
        controls.disabled = courses.length === 0;
        renderCourses();
        const skippedCount = data.length - validEntries.length;
        loadStatus.textContent = `Loaded ${courses.length} courses from ${file.name}.`;
        if (skippedCount > 0) {
            loadStatus.textContent += ` Skipped ${skippedCount} entries that were not course objects.`;
        }
    } catch (error) {
        errorMessage.textContent = error.message || "The file could not be read. Please try again.";
        errorMessage.hidden = false;
        loadStatus.textContent = courses.length > 0
            ? "File not loaded. The previously loaded courses are still available."
            : "No courses loaded. Choose another file to try again.";
    } finally {
        fileInput.disabled = false;
        // Allow the same file to be selected again after it has been corrected.
        fileInput.value = "";
    }
}

fileInput.addEventListener("change", loadCourses);
for (const field of filterFields) {
    filterMenus[field].addEventListener("change", renderCourses);
}
sortBy.addEventListener("change", renderCourses);
sortOrder.addEventListener("change", renderCourses);
document.getElementById("reset-filters").addEventListener("click", () => {
    for (const field of filterFields) {
        filterMenus[field].value = "";
    }
    renderCourses();
});
