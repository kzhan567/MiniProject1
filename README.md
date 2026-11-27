# Mini Project 1: Course Explorer

In this mini-project, you'll make a website to browse courses, using different JavaScript techniques for interactivity. Each requirement is marked with the week(s) where we cover the topic we need, so you will be able to start early. Since this is the first project, scroll to the end (after the grading criteria) for a *suggestion* on how to work step-by-step. For the second mini project, part of the challenge is figuring out how to sequence the development yourself. 

You will load a file containing course objects from courses.json (i.e., all the processing and data loading happens in client-side code), since we won't learn in this course how to run and connect to a server that would provide this data.

1. **HTML Layout**

*Week 2 (HTML/CSS) for basic layout, Week 5 (DOM) for learning to add interactivity. You'll have to do later steps to be able to populate filter drop-downs dynamically, but you can get started with hard-coded values to test.*

Create a well-structured HTML page that provides a user interface for users to upload data, filter courses by at least 4 attributes (at least 1 each of numeric and text), and apply sorting. The layout should include an input element for file uploads (use `<input type="file">`), drop-down forms to filter based on different criteria, and a display area to show the details of a single focused course. You can find examples for elements not covered in detail in class here: https://www.htmlandcssbook.com/code-samples/.

Ensure the page is styled appropriately for easy navigation. Use CSS to visually define the different areas of the page (e.g., with colours or borders). **You are not required to exactly replicate the style or layout shown in the image, it is just an example**.

![HTML Layout](page_no_filters.jpg)

2. **Course Class Definition** 

*Week 8-9 (Object-oriented programming and classes)*

Define a `Course` class to encapsulate the details of each course entry included in the JSON objects (e.g., title, department, etc). Create a constructor, and methods (getters, any functions needed to implement functionality in subsequent steps) for retrieving and formatting course details.

3. **Data Loading**

 *Week 11 (Array methods) for loading JSON, Week 4-5 for try/catch error handling, Weeks 8-9 for handling missing fields, Week 5 (DOM) for putting the data on the page*
 
The webpage should allow users to load course data from a JSON file. The data must be properly parsed, and any errors during loading should be handled gracefully, ensuring the program doesn't crash and missing fields are handled in a reasonable and consistent way. Users will first browse and upload the JSON file containing course listings, after which the course data will be displayed in a list format. **Note: Due to browser security restrictions, JavaScript cannot directly access local files. Your page must be designed for a user to manually select and upload the JSON file; attempting to directly load local files via JavaScript will not work.**

Example of error handling: 
![Error](page_error.png)

4. **Filtering Functionality**

*Week 11 (Array methods)*

**You MUST use the `filter` array method to implement the filters, not another method.**

 Implement the filtering functionality that allows users to filter courses based on the criteria you chose in step 1. The filtering options should be generated based on the available data, and the project may be tested on slightly different objects than those provided. (That is, **don't** hard-code a list of categories, except to test.) Once you you have a list of categories derived from your objects, you can get the unique values using a `Set` object (look it up, we likely will not cover it in class). (You are not *required* to use `Set`, it's just a common way to remove duplicates from an array.)
 
 As users select different filters, the course listing should be updated to reflect only those course that match the selected criteria. The user should be able to select multiple filters at once and have them all applied.

![Filters](page_filter_bar.jpg)

5. **Sorting Functionality**:

*Week 11 (Array methods)*

**You MUST use the `sort` array method to implement the sort, not another method.**

 Provide sorting options to allow users to sort courses by title, id, or semester. You will need to write a function to sort by date! You **may** assume that any dates you recieve are in the exact format "Winter XXXX", "Spring XXXX", "Summer XXXX", or "Fall XXXX" where XXXX is a 4-digit year (like 2025 or 2026), however dates could be missing entirely ("" or null). Courses with missing/invalid semesters should sort to one end, not crash the function. Sorting does not need to be stable across multiple sorts — each new sort can apply independently, without preserving the order from a previous sort as a secondary order. 

![Sorting](page_sort_bar.jpg)

6. **Interactive Course Details**

*Week 5 (DOM) and Weeks 8-9 (Classes)*

 Users should be able to click on each course listing to view more detailed information about the course. **You are not required to use the exact order/format below.** 

![Details](page_details.png)

## Grading (10 points total)

1 point each for:
- HTML layout & CSS
- File Input and Loading JSON
- `Course` class: constructor and other functions required to support the other steps, **must** be implemented as a class
- Course detail panel: Displays course information in a readable format, functions correctly when a course is clicked on.  
- Error handling: Gracefully handle unexpected input such as incorrectly-formatted objects or missing fields. Ask if you're not sure if you code needs to handle a certain kind of error. 
- Code quality: Clear descriptive naming for variable names and functions, logic broken into reasonably-sized functions rather than one large block, no dead code (not used in final functionality) or leftover debug statements, consistent formatting.

2 points each for:
- Filtering functionality: 1 point for filtering functionality **implemented with `filter`** on 4 categories (at least 1 text and at least 1 numeric), 1 point for correctly populating dropdown menus)
- Sorting functionality: 1 point for basic sorting functionality **implemented with `sort`**, 1 point for correct sorting by semester)

For each component, partial marks will be given for partial implementation. The marks for filtering, sorting, and the course detail panel include both the underlying logic and correctly attaching to the relevant HTML elements.

## Submission Requirements
1. Submit index.html as well as any required scripts or stylesheets on Gradescope. **Make sure the repository you submit only contains files needed for this assignment.**
2. Separate your JavaScript code, HTML code, and CSS. 

## Suggested development proccess (with required background)

You are not required to follow this order! It's just one way that you can start some components before all necessary topics are covered.

1. Make a static website with the required elements. Make sure to include the `id` attribute for each element to make the next step easier. (HTML, CSS)
2. Test interactivity by populating filters with an array of strings that you hardcode, and an alert box for the button. (Hint: the event type should be `change`.) You'll replace that with dynamic filters and the proper button functionality later. (DOM)
3. Make the `Course` class. You can test with individual objects copied and pasted into your code from the `courses.json` file, loaded with `JSON.parse`. (Classes)
5. Add getters to your `Course` class. (Classes)
6. Add a function in the `Course` class to display all properties as a string. Add an event handler to the list of courses that calls this function to get text for the display box.
5. Change the event handler for your file button to use a `FileReader` object. (Covered briefly in Array Methods week)
6. Add error handling for if the file is empty or incorrectly formatted. You will need to add in another HTML element to show the error message.
7. Add the filtering functionality, and populate the filter drop-downs dynamically. (Array methods and DOM)
8. Add the sorting functionality. You will need to write a function to sort by date. (Array methods and DOM)
9. Double-check edge cases and error handling. For example: Can your code handle an incorrectly-formatted object without crashing? Does it act how you expect with duplicate entries?

