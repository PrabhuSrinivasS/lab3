import "./first.css";
import Post from "./first";

const Posts = () => {
  const blogPosts = [
    {
      title: "JAVASCRIPT",
      body: "JavaScript is the world's most popular lightweight, interpreted compiled programming language. It powers interactive web experiences across billions of devices. JavaScript enables developers to create dynamic, responsive user interfaces with features like DOM manipulation, event handling, and asynchronous programming. From simple form validation to complex single-page applications, JavaScript has become essential for modern web development. Learning JavaScript opens doors to both frontend and backend development with Node.js.",
      author: "Nishant Singh",
      imgUrl: "https://media.geeksforgeeks.org/img-practice/banner/diving-into-excel-thumbnail.png",
    },
    {
      title: "Data Structure",
      body: "Stack follows LIFO (Last In First Out) order and is a fundamental data structure in computer science. Understanding stacks is crucial for solving problems like expression evaluation, backtracking, and browser history. Stacks implement recursive algorithms efficiently and are used in depth-first search algorithms. Each operation like push and pop operates in constant O(1) time. Mastering data structures like stacks helps developers write optimized and efficient code for real-world applications.",
      author: "Suresh Kr",
      imgUrl: "https://media.geeksforgeeks.org/img-practice/banner/coa-gate-2022-thumbnail.png",
    },
    {
      title: "Algorithm",
      body: "Algorithm means a process or set of rules to solve a problem. Algorithms are step-by-step procedures that transform input into desired output. Understanding algorithm design patterns like divide-and-conquer, dynamic programming, and greedy approaches is essential for competitive programming and technical interviews. Algorithm complexity analysis using Big O notation helps developers choose optimal solutions. From sorting to graph traversal, studying algorithms improves problem-solving skills and code efficiency.",
      author: "Monu Kr",
      imgUrl: "https://media.geeksforgeeks.org/img-practice/banner/google-test-series-thumbnail.png",
    },
    {
      title: "Computer Network",
      body: "Computer network connects multiple devices for communication and resource sharing. Networks enable global connectivity through protocols like TCP/IP, HTTP, and DNS. Understanding network layers, routing algorithms, and security protocols is vital for building scalable applications. From local area networks (LAN) to the Internet, networks form the backbone of modern communication systems. Network security through encryption and firewalls protects sensitive data while enabling seamless information exchange between computers.",
      author: "Sonu Kr",
      imgUrl: "https://media.geeksforgeeks.org/img-practice/banner/cp-maths-java-thumbnail.png",
    },
  ];

  return (
    <div className="posts-container">
      {blogPosts.map((post, index) => (
        <Post
          key={index}
          post={post}
        />
      ))}
    </div>
  );
};

export default Posts;
