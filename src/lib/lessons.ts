export type LessonSection = {
  title: string;
  content: string;
  code?: string;
  tip?: string;
  warning?: string;
};

export type LessonCategory =
  | "beginner"
  | "advanced"
  | "embedded"
  | "operating-systems";

export type Lesson = {
  slug: string;
  title: string;
  description: string;
  duration: string;
  order: number;
  category: LessonCategory;
  sections: LessonSection[];
  exercise?: {
    prompt: string;
    hint: string;
    solution: string;
  };
};

export const lessons: Lesson[] = [
  {
    slug: "introduction",
    title: "Introduction to C",
    description: "Discover why C matters and what you'll need to get started.",
    duration: "5 min",
    order: 1,
    category: "beginner",
    sections: [
      {
        title: "What is C?",
        content:
          "C is a general-purpose programming language created in 1972 by Dennis Ritchie at Bell Labs. It sits close to the hardware, giving you fine-grained control over memory and performance while remaining readable enough for large projects.",
      },
      {
        title: "Why learn C?",
        content:
          "Operating systems (Linux, Windows kernel), databases (SQLite, Redis), game engines, embedded systems, and countless libraries are written in C. Learning C teaches you how computers actually work — memory, pointers, and the stack — which makes every other language easier to understand.",
      },
      {
        title: "What you'll need",
        content:
          "Install a C compiler. On macOS and Linux, GCC or Clang usually come pre-installed. On Windows, install MinGW-w64 or use WSL. You'll also want a text editor or IDE — VS Code with the C/C++ extension works great.",
        code: `# Check if a compiler is installed
gcc --version
# or
clang --version`,
        tip: "Run these commands in your terminal. If you see a version number, you're ready to go!",
      },
    ],
  },
  {
    slug: "hello-world",
    title: "Your First Program",
    description: "Write, compile, and run the classic Hello World program.",
    duration: "10 min",
    order: 2,
    category: "beginner",
    sections: [
      {
        title: "Anatomy of a C program",
        content:
          "Every C program has a main function — the entry point where execution begins. The #include directive pulls in library code. In this case, stdio.h gives us printf for printing text.",
        code: `#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}`,
      },
      {
        title: "Breaking it down",
        content:
          "#include <stdio.h> — imports the Standard Input/Output library.\n\nint main(void) — declares the main function. It returns an int (0 means success).\n\nprintf(...) — prints text to the terminal. \\n is a newline character.\n\nreturn 0; — tells the operating system the program finished successfully.",
      },
      {
        title: "Compile and run",
        content:
          "Save the file as hello.c, then compile and run it from your terminal:",
        code: `# Compile: creates an executable named 'hello'
gcc hello.c -o hello

# Run the program
./hello
# Output: Hello, World!`,
        tip: "The -o flag names your output file. Without it, GCC creates a file called a.out on Unix systems.",
      },
    ],
    exercise: {
      prompt: "Modify the Hello World program to print your name instead.",
      hint: 'Change the string inside printf to include your name, e.g. printf("Hello, I am Alex!\\n");',
      solution: `#include <stdio.h>

int main(void) {
    printf("Hello, I am Alex!\\n");
    return 0;
}`,
    },
  },
  {
    slug: "variables-and-types",
    title: "Variables & Data Types",
    description: "Store and manipulate data using C's fundamental types.",
    duration: "12 min",
    order: 3,
    category: "beginner",
    sections: [
      {
        title: "Declaring variables",
        content:
          "Variables hold data in memory. You must declare a variable's type before using it. C is statically typed — the type never changes after declaration.",
        code: `#include <stdio.h>

int main(void) {
    int age = 25;
    float price = 19.99f;
    char grade = 'A';
    double pi = 3.14159265359;

    printf("Age: %d\\n", age);
    printf("Price: %.2f\\n", price);
    printf("Grade: %c\\n", grade);
    printf("Pi: %.5f\\n", pi);

    return 0;
}`,
      },
      {
        title: "Common data types",
        content:
          "int — whole numbers (typically 4 bytes)\n\nfloat — single-precision decimal (~7 digits)\n\ndouble — double-precision decimal (~15 digits)\n\nchar — a single character (1 byte)\n\nvoid — means 'no type' (used for functions that return nothing)",
      },
      {
        title: "Format specifiers",
        content:
          "When printing with printf, use format specifiers to tell it what type to expect:",
        code: `int x = 42;
printf("%d", x);    // %d  → int
printf("%f", 3.14); // %f  → float/double
printf("%c", 'Z');  // %c  → char
printf("%s", "hi"); // %s  → string
printf("%p", &x);   // %p  → pointer address`,
        tip: "Mismatching format specifiers and variable types is undefined behavior — always pair them correctly.",
      },
    ],
    exercise: {
      prompt: "Declare variables for a product's name (string), price (float), and quantity (int). Print them formatted nicely.",
      hint: "Use a char array for the name: char name[] = \"Widget\";",
      solution: `#include <stdio.h>

int main(void) {
    char name[] = "Widget";
    float price = 9.99f;
    int quantity = 100;

    printf("Product: %s\\n", name);
    printf("Price: $%.2f\\n", price);
    printf("Quantity: %d\\n", quantity);

    return 0;
}`,
    },
  },
  {
    slug: "input-and-output",
    title: "Input & Output",
    description: "Read user input and display formatted output.",
    duration: "10 min",
    order: 4,
    category: "beginner",
    sections: [
      {
        title: "Reading input with scanf",
        content:
          "scanf reads formatted input from stdin (usually the keyboard). Like printf, it uses format specifiers. Pass the address of variables with & (the address-of operator).",
        code: `#include <stdio.h>

int main(void) {
    int age;
    char name[50];

    printf("Enter your name: ");
    scanf("%49s", name);

    printf("Enter your age: ");
    scanf("%d", &age);

    printf("Hello, %s! You are %d years old.\\n", name, age);

    return 0;
}`,
        warning:
          "scanf with %s is unsafe for unchecked buffer sizes. Always limit string length (e.g. %49s for a 50-char buffer).",
      },
      {
        title: "Output formatting",
        content:
          "printf supports width, precision, and alignment flags for polished output:",
        code: `printf("%-10s | %5d | $%8.2f\\n", "Apple", 5, 1.50);
printf("%-10s | %5d | $%8.2f\\n", "Banana", 12, 0.75);
// Apple      |     5 | $    1.50
// Banana     |    12 | $    0.75`,
      },
    ],
    exercise: {
      prompt: "Write a program that asks for two numbers and prints their sum, difference, product, and quotient.",
      hint: "Read both numbers with scanf, then compute and print each result.",
      solution: `#include <stdio.h>

int main(void) {
    double a, b;

    printf("Enter first number: ");
    scanf("%lf", &a);
    printf("Enter second number: ");
    scanf("%lf", &b);

    printf("Sum:        %.2f\\n", a + b);
    printf("Difference: %.2f\\n", a - b);
    printf("Product:    %.2f\\n", a * b);
    printf("Quotient:   %.2f\\n", a / b);

    return 0;
}`,
    },
  },
  {
    slug: "operators",
    title: "Operators",
    description: "Perform arithmetic, comparisons, and logical operations.",
    duration: "8 min",
    order: 5,
    category: "beginner",
    sections: [
      {
        title: "Arithmetic operators",
        content: "C supports the standard math operators you're already familiar with:",
        code: `int a = 10, b = 3;

printf("%d + %d = %d\\n", a, b, a + b);  // 13
printf("%d - %d = %d\\n", a, b, a - b);  // 7
printf("%d * %d = %d\\n", a, b, a * b);  // 30
printf("%d / %d = %d\\n", a, b, a / b);  // 3  (integer division!)
printf("%d %% %d = %d\\n", a, b, a % b); // 1  (remainder)`,
        tip: "Integer division truncates — 10 / 3 is 3, not 3.33. Cast to float for decimal results: (float)a / b",
      },
      {
        title: "Comparison & logical operators",
        content:
          "Comparison operators return 1 (true) or 0 (false). Logical operators combine conditions:",
        code: `int x = 5, y = 10;

// Comparison
x == y   // equal?         → 0 (false)
x != y   // not equal?     → 1 (true)
x < y    // less than?     → 1 (true)
x >= y   // greater/equal? → 0 (false)

// Logical
(x > 0) && (y > 0)  // AND — both true  → 1
(x > 0) || (y < 0)  // OR  — either true → 1
!(x == y)           // NOT — flip result → 1`,
      },
      {
        title: "Increment & assignment",
        content:
          "Shorthand operators make updating variables concise:",
        code: `int n = 5;
n++;       // n is now 6  (post-increment)
++n;       // n is now 7  (pre-increment)
n += 3;    // n is now 10 (same as n = n + 3)
n *= 2;    // n is now 20 (same as n = n * 2)`,
      },
    ],
  },
  {
    slug: "control-flow",
    title: "Control Flow",
    description: "Make decisions with if, else if, and else statements.",
    duration: "10 min",
    order: 6,
    category: "beginner",
    sections: [
      {
        title: "if / else if / else",
        content:
          "Control flow lets your program make decisions. Conditions in parentheses must evaluate to non-zero (true) or zero (false).",
        code: `#include <stdio.h>

int main(void) {
    int score;
    printf("Enter your score (0-100): ");
    scanf("%d", &score);

    if (score >= 90) {
        printf("Grade: A\\n");
    } else if (score >= 80) {
        printf("Grade: B\\n");
    } else if (score >= 70) {
        printf("Grade: C\\n");
    } else if (score >= 60) {
        printf("Grade: D\\n");
    } else {
        printf("Grade: F\\n");
    }

    return 0;
}`,
      },
      {
        title: "The switch statement",
        content:
          "When checking one variable against many constant values, switch is cleaner than a chain of if/else:",
        code: `#include <stdio.h>

int main(void) {
    char op = '+';
    int a = 10, b = 5, result;

    switch (op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = a / b; break;
        default:
            printf("Unknown operator\\n");
            return 1;
    }

    printf("Result: %d\\n", result);
    return 0;
}`,
        tip: "Don't forget break! Without it, execution falls through to the next case.",
      },
    ],
    exercise: {
      prompt: "Write a program that checks if a number is positive, negative, or zero.",
      hint: "Use if / else if / else comparing the number to 0.",
      solution: `#include <stdio.h>

int main(void) {
    int num;
    printf("Enter a number: ");
    scanf("%d", &num);

    if (num > 0) {
        printf("%d is positive.\\n", num);
    } else if (num < 0) {
        printf("%d is negative.\\n", num);
    } else {
        printf("The number is zero.\\n");
    }

    return 0;
}`,
    },
  },
  {
    slug: "loops",
    title: "Loops",
    description: "Repeat code with for, while, and do-while loops.",
    duration: "12 min",
    order: 7,
    category: "beginner",
    sections: [
      {
        title: "The for loop",
        content:
          "Best when you know how many times to iterate. It has three parts: initialization, condition, and update.",
        code: `#include <stdio.h>

int main(void) {
    // Print numbers 1 through 10
    for (int i = 1; i <= 10; i++) {
        printf("%d ", i);
    }
    printf("\\n");

    // Sum of 1 to 100
    int sum = 0;
    for (int i = 1; i <= 100; i++) {
        sum += i;
    }
    printf("Sum: %d\\n", sum);  // 5050

    return 0;
}`,
      },
      {
        title: "while and do-while",
        content:
          "while checks the condition before each iteration. do-while checks after — so the body always runs at least once.",
        code: `#include <stdio.h>

int main(void) {
    // while: may run zero times
    int count = 0;
    while (count < 5) {
        printf("while: %d\\n", count);
        count++;
    }

    // do-while: runs at least once
    int n = 0;
    do {
        printf("do-while: %d\\n", n);
        n++;
    } while (n < 5);

    return 0;
}`,
      },
      {
        title: "break and continue",
        content:
          "break exits the loop immediately. continue skips the rest of the current iteration and moves to the next one.",
        code: `for (int i = 0; i < 10; i++) {
    if (i == 3) continue;  // skip 3
    if (i == 7) break;     // stop at 7
    printf("%d ", i);
}
// Output: 0 1 2 4 5 6`,
      },
    ],
    exercise: {
      prompt: "Print the multiplication table for a number entered by the user (1 through 10).",
      hint: "Use a for loop from 1 to 10 and multiply each iteration by the user's number.",
      solution: `#include <stdio.h>

int main(void) {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);

    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\\n", n, i, n * i);
    }

    return 0;
}`,
    },
  },
  {
    slug: "functions",
    title: "Functions",
    description: "Organize code into reusable blocks with parameters and return values.",
    duration: "12 min",
    order: 8,
    category: "beginner",
    sections: [
      {
        title: "Defining and calling functions",
        content:
          "Functions encapsulate logic. Declare the return type, name, parameters, and body. Call them by name with arguments.",
        code: `#include <stdio.h>

// Function declaration (prototype)
int add(int a, int b);
void greet(const char *name);

int main(void) {
    greet("Alice");
    printf("3 + 4 = %d\\n", add(3, 4));
    return 0;
}

void greet(const char *name) {
    printf("Hello, %s!\\n", name);
}

int add(int a, int b) {
    return a + b;
}`,
      },
      {
        title: "Pass by value vs. pass by reference",
        content:
          "C passes arguments by value — the function gets a copy. To modify the original, pass a pointer:",
        code: `#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 10, y = 20;
    printf("Before: x=%d, y=%d\\n", x, y);
    swap(&x, &y);
    printf("After:  x=%d, y=%d\\n", x, y);
    return 0;
}`,
        tip: "We'll cover pointers in depth in a later lesson. For now, remember: & gets an address, * dereferences it.",
      },
    ],
    exercise: {
      prompt: "Write a function is_prime(n) that returns 1 if n is prime, 0 otherwise. Test it in main with a few numbers.",
      hint: "A prime has no divisors between 2 and sqrt(n). Loop and return 0 if any divide evenly.",
      solution: `#include <stdio.h>
#include <math.h>

int is_prime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i <= (int)sqrt(n); i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    for (int i = 2; i <= 20; i++) {
        if (is_prime(i))
            printf("%d is prime\\n", i);
    }
    return 0;
}`,
    },
  },
  {
    slug: "arrays",
    title: "Arrays",
    description: "Store collections of data in contiguous memory.",
    duration: "10 min",
    order: 9,
    category: "beginner",
    sections: [
      {
        title: "Declaring and accessing arrays",
        content:
          "Arrays hold multiple values of the same type. Indexing starts at 0 and goes up to size - 1.",
        code: `#include <stdio.h>

int main(void) {
    int numbers[5] = {10, 20, 30, 40, 50};

    // Access by index
    printf("First:  %d\\n", numbers[0]);  // 10
    printf("Third:  %d\\n", numbers[2]);  // 30
    printf("Last:   %d\\n", numbers[4]);  // 50

    // Loop through array
    for (int i = 0; i < 5; i++) {
        printf("numbers[%d] = %d\\n", i, numbers[i]);
    }

    return 0;
}`,
      },
      {
        title: "Arrays and functions",
        content:
          "When you pass an array to a function, you're really passing a pointer to its first element. You typically also pass the size:",
        code: `#include <stdio.h>

int sum_array(const int *arr, int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += arr[i];
    }
    return total;
}

int main(void) {
    int data[] = {1, 2, 3, 4, 5};
    int size = sizeof(data) / sizeof(data[0]);
    printf("Sum: %d\\n", sum_array(data, size));  // 15
    return 0;
}`,
        tip: "sizeof(data) / sizeof(data[0]) is a common idiom to get array length — but only works where the array is declared, not after passing to a function.",
      },
    ],
    exercise: {
      prompt: "Write a program that finds the largest and smallest values in an integer array.",
      hint: "Initialize max and min to the first element, then loop and update as needed.",
      solution: `#include <stdio.h>

int main(void) {
    int arr[] = {34, 12, 89, 5, 67, 23};
    int size = sizeof(arr) / sizeof(arr[0]);

    int max = arr[0], min = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }

    printf("Max: %d, Min: %d\\n", max, min);
    return 0;
}`,
    },
  },
  {
    slug: "strings",
    title: "Strings",
    description: "Work with text using character arrays and string functions.",
    duration: "10 min",
    order: 10,
    category: "beginner",
    sections: [
      {
        title: "Strings in C",
        content:
          "C has no built-in string type. Strings are arrays of char ending with a null terminator '\\0'. String literals like \"hello\" include the null terminator automatically.",
        code: `#include <stdio.h>

int main(void) {
    // String literal
    char greeting[] = "Hello";

    // Manual character array
    char name[] = {'A', 'l', 'i', 'c', 'e', '\\0'};

    printf("%s\\n", greeting);  // Hello
    printf("%s\\n", name);      // Alice

    // String length (excluding null)
    int len = 0;
    while (greeting[len] != '\\0') len++;
    printf("Length: %d\\n", len);  // 5

    return 0;
}`,
      },
      {
        title: "Common string functions",
        content:
          "The string.h library provides essential string utilities:",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char src[] = "Hello";
    char dest[20];

    strcpy(dest, src);           // copy
    strcat(dest, ", World!");    // concatenate
    int len = strlen(dest);      // length

    printf("%s (length: %d)\\n", dest, len);
    // Hello, World! (length: 13)

    // Compare strings
    if (strcmp("abc", "abc") == 0)
        printf("Strings are equal\\n");

    return 0;
}`,
        warning:
          "Always ensure destination buffers are large enough. strcpy and strcat do not check bounds — buffer overflows are a common source of bugs.",
      },
    ],
    exercise: {
      prompt: "Write a program that counts vowels (a, e, i, o, u) in a string entered by the user.",
      hint: "Loop through each character and check if it's a vowel using if or switch.",
      solution: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    char str[100];
    int count = 0;

    printf("Enter a string: ");
    scanf("%99s", str);

    for (int i = 0; str[i] != '\\0'; i++) {
        char c = tolower(str[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')
            count++;
    }

    printf("Vowels: %d\\n", count);
    return 0;
}`,
    },
  },
  {
    slug: "pointers",
    title: "Pointers Basics",
    description: "Understand memory addresses and how pointers unlock C's power.",
    duration: "15 min",
    order: 11,
    category: "beginner",
    sections: [
      {
        title: "What is a pointer?",
        content:
          "A pointer is a variable that stores a memory address. The & operator gets an address; the * operator dereferences (accesses the value at) an address.",
        code: `#include <stdio.h>

int main(void) {
    int x = 42;
    int *ptr = &x;  // ptr holds the address of x

    printf("Value of x:    %d\\n", x);       // 42
    printf("Address of x:  %p\\n", (void*)&x);
    printf("Value of ptr:  %p\\n", (void*)ptr);
    printf("Dereference:   %d\\n", *ptr);    // 42

    *ptr = 100;  // modify x through the pointer
    printf("x is now:      %d\\n", x);       // 100

    return 0;
}`,
      },
      {
        title: "Pointers and arrays",
        content:
          "Array names decay to pointers to their first element. Pointer arithmetic moves by the size of the pointed-to type:",
        code: `#include <stdio.h>

int main(void) {
    int arr[] = {10, 20, 30, 40, 50};
    int *p = arr;  // same as &arr[0]

    for (int i = 0; i < 5; i++) {
        printf("arr[%d] = %d (via *(p+%d) = %d)\\n",
               i, arr[i], i, *(p + i));
    }

    return 0;
}`,
        tip: "arr[i] and *(arr + i) are equivalent. This is why pointer arithmetic is fundamental to C.",
      },
      {
        title: "Null pointers",
        content:
          "A null pointer (NULL) points to nothing. Always initialize pointers and check for NULL before dereferencing:",
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *ptr = NULL;

    if (ptr == NULL) {
        printf("Pointer is null, not dereferencing.\\n");
    }

    // Dynamic allocation returns a pointer
    ptr = malloc(sizeof(int));
    if (ptr != NULL) {
        *ptr = 42;
        printf("Allocated value: %d\\n", *ptr);
        free(ptr);  // always free what you malloc
        ptr = NULL;
    }

    return 0;
}`,
        warning:
          "Dereferencing a NULL or dangling pointer causes a segmentation fault. Always free allocated memory and set the pointer to NULL afterward.",
      },
    ],
    exercise: {
      prompt: "Write a function void reverse(int *arr, int size) that reverses an array in place using pointers.",
      hint: "Swap elements from both ends moving toward the center using two pointers or indices.",
      solution: `#include <stdio.h>

void reverse(int *arr, int size) {
    int *start = arr;
    int *end = arr + size - 1;
    while (start < end) {
        int temp = *start;
        *start = *end;
        *end = temp;
        start++;
        end--;
    }
}

int main(void) {
    int arr[] = {1, 2, 3, 4, 5};
    int size = 5;
    reverse(arr, size);
    for (int i = 0; i < size; i++)
        printf("%d ", arr[i]);
    printf("\\n");
    return 0;
}`,
    },
  },
  {
    slug: "structs",
    title: "Structs",
    description: "Group related data into custom types.",
    duration: "10 min",
    order: 12,
    category: "beginner",
    sections: [
      {
        title: "Defining and using structs",
        content:
          "A struct groups variables of different types under one name — like a lightweight record or object:",
        code: `#include <stdio.h>
#include <string.h>

struct Student {
    char name[50];
    int age;
    float gpa;
};

int main(void) {
    struct Student s1;
    strcpy(s1.name, "Alice");
    s1.age = 20;
    s1.gpa = 3.85;

    // Designated initializer (C99)
    struct Student s2 = {"Bob", 22, 3.60};

    printf("%s is %d years old with GPA %.2f\\n",
           s1.name, s1.age, s1.gpa);
    printf("%s is %d years old with GPA %.2f\\n",
           s2.name, s2.age, s2.gpa);

    return 0;
}`,
      },
      {
        title: "typedef and pointers to structs",
        content:
          "typedef creates an alias so you don't have to write struct every time. The arrow operator (->) accesses members through a pointer:",
        code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char title[100];
    char author[50];
    int year;
} Book;

void print_book(const Book *b) {
    printf("\\"%s\\" by %s (%d)\\n", b->title, b->author, b->year);
}

int main(void) {
    Book *book = malloc(sizeof(Book));
    strcpy(book->title, "The C Programming Language");
    strcpy(book->author, "Kernighan & Ritchie");
    book->year = 1978;

    print_book(book);
    free(book);

    return 0;
}`,
        tip: "Use -> when you have a pointer to a struct (ptr->member). Use . when you have the struct directly (obj.member).",
      },
    ],
    exercise: {
      prompt: "Create a struct Rectangle with width and height. Write a function that computes area and perimeter.",
      hint: "Use float for dimensions. Return values via struct or print inside the function.",
      solution: `#include <stdio.h>

typedef struct {
    float width;
    float height;
} Rectangle;

float area(Rectangle r) {
    return r.width * r.height;
}

float perimeter(Rectangle r) {
    return 2 * (r.width + r.height);
}

int main(void) {
    Rectangle rect = {5.0f, 3.0f};
    printf("Area: %.1f\\n", area(rect));
    printf("Perimeter: %.1f\\n", perimeter(rect));
    return 0;
}`,
    },
  },
  {
    slug: "multi-file-projects",
    title: "Multi-File Projects",
    description:
      "Split code across header and source files for maintainable programs.",
    duration: "15 min",
    order: 13,
    category: "advanced",
    sections: [
      {
        title: "Why split your code?",
        content:
          "Single-file programs work for learning, but real C projects grow quickly. Splitting code into multiple files gives you:\n\n• Separation of concerns — each module handles one job\n• Faster rebuilds — only changed files recompile\n• Reusable libraries — share code across projects\n• Cleaner collaboration — teammates edit different files\n\nThe standard pattern is a .h header file for declarations (what exists) and a .c source file for definitions (how it works).",
      },
      {
        title: "Header vs. source files",
        content:
          "Header files (.h) expose the public interface — function prototypes, struct definitions, constants, and typedefs. Source files (.c) contain the actual implementation and are compiled into object files.",
        code: `// math_utils.h — declarations (the interface)
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

int add(int a, int b);
int multiply(int a, int b);

#endif`,
      },
      {
        title: "The matching source file",
        content:
          "The .c file includes its own header and provides the function bodies. Other files that need these functions include the header too.",
        code: `// math_utils.c — definitions (the implementation)
#include "math_utils.h"

int add(int a, int b) {
    return a + b;
}

int multiply(int a, int b) {
    return a * b;
}`,
      },
      {
        title: "Putting it together in main",
        content:
          "main.c ties everything together. It includes the headers it needs and calls functions defined in other modules.",
        code: `// main.c
#include <stdio.h>
#include "math_utils.h"

int main(void) {
    printf("3 + 4 = %d\\n", add(3, 4));
    printf("3 * 4 = %d\\n", multiply(3, 4));
    return 0;
}`,
      },
      {
        title: "Include guards",
        content:
          "Without protection, a header included twice causes duplicate symbol errors. Include guards wrap the header so its contents are processed only once per translation unit.",
        code: `#ifndef MATH_UTILS_H    // if not yet defined...
#define MATH_UTILS_H    // ...define it and include contents

// declarations here

#endif                  // end of guarded region

// Modern alternative: #pragma once (supported by GCC, Clang, MSVC)`,
        tip: "Name guards after the file: MYPROJECT_MODULE_H. Consistent naming prevents collisions across a large codebase.",
      },
      {
        title: "Quotes vs. angle brackets",
        content:
          "#include \"math_utils.h\" — searches the current directory first, then system paths. Use for your own headers.\n\n#include <stdio.h> — searches system include paths only. Use for standard library and third-party headers installed system-wide.",
      },
    ],
    exercise: {
      prompt:
        "Create a greet.h / greet.c pair with a void greet(const char *name) function, then call it from main.c.",
      hint: "Put the prototype in greet.h with include guards. Implement greet in greet.c. Include greet.h in main.c.",
      solution: `// greet.h
#ifndef GREET_H
#define GREET_H

void greet(const char *name);

#endif

// greet.c
#include <stdio.h>
#include "greet.h"

void greet(const char *name) {
    printf("Hello, %s!\\n", name);
}

// main.c
#include "greet.h"

int main(void) {
    greet("World");
    return 0;
}`,
    },
  },
  {
    slug: "project-directory-structure",
    title: "Project Directory Structure",
    description:
      "Organize files and folders the way professional C projects do.",
    duration: "12 min",
    order: 14,
    category: "advanced",
    sections: [
      {
        title: "From files to folders",
        content:
          "Once a project has more than a few modules, flat directories become hard to navigate. A consistent folder layout helps you — and anyone reading your code — find things instantly.",
      },
      {
        title: "A typical project layout",
        content:
          "Here is a layout that scales from small utilities to medium-sized applications:",
        code: `myproject/
├── include/          # Public headers (installed/shipped with the lib)
│   └── myproject/
│       ├── core.h
│       └── utils.h
├── src/              # Source files (.c)
│   ├── core.c
│   ├── utils.c
│   └── main.c
├── lib/              # Third-party or vendored dependencies
├── tests/            # Unit tests
│   └── test_utils.c
├── docs/             # Documentation
├── build/            # Generated object files & binaries (gitignored)
├── Makefile          # Build instructions
├── README.md
└── .gitignore`,
      },
      {
        title: "Public vs. private headers",
        content:
          "Public headers live in include/ and define your project's API — what other code is allowed to call. Private headers stay inside src/ and are only included by implementation files in the same module.\n\nFor example, utils_internal.h might hold helpers used only within utils.c. Never put private headers in include/.",
        tip: "Mirror your public header paths in include/myproject/ so consumers can write #include <myproject/core.h> after installation.",
      },
      {
        title: "Naming conventions",
        content:
          "Consistency matters more than which convention you pick. Common patterns in C projects:\n\n• Files: snake_case — user_manager.c, user_manager.h\n• Functions: snake_case — create_user(), free_user()\n• Types: snake_case or PascalCase — user_t or User\n• Constants/macros: SCREAMING_SNAKE_CASE — MAX_USERS, BUFFER_SIZE\n• Prefix public symbols — mylib_init() avoids name clashes when linking multiple libraries",
      },
      {
        title: "The build/ directory",
        content:
          "Never commit compiled artifacts. Add build/ to .gitignore and direct all object files, libraries, and executables there. This keeps your source tree clean and makes clean rebuilds trivial.",
        code: `# .gitignore
build/
*.o
*.a
*.so
*.exe
.DS_Store`,
        warning:
          "Mixing source and build artifacts in the same directory is a common beginner mistake. It makes version control noisy and clean builds unreliable.",
      },
      {
        title: "Libraries: static vs. shared",
        content:
          "Static libraries (.a) are linked at compile time — the library code is copied into your executable. Shared libraries (.so on Linux, .dylib on macOS, .dll on Windows) are loaded at runtime.\n\nFor small projects and learning, static linking is simpler. Shared libraries matter when multiple programs use the same library and you want to update it without recompiling everything.",
        code: `# Create a static library from object files
gcc -c src/core.c -o build/core.o
gcc -c src/utils.c -o build/utils.o
ar rcs build/libmyproject.a build/core.o build/utils.o

# Link against the static library
gcc src/main.c -Iinclude -Lbuild -lmyproject -o build/myapp`,
      },
    ],
    exercise: {
      prompt:
        "Sketch a directory tree for a calculator app with arithmetic, memory, and I/O modules. Label which files are public headers, private sources, and tests.",
      hint: "Use include/calc/ for public API headers, src/ for each module's .c file, and tests/ for test files.",
      solution: `calc/
├── include/calc/
│   ├── arithmetic.h    # public: add, subtract, multiply, divide
│   ├── memory.h        # public: store, recall, clear
│   └── io.h            # public: read_input, print_result
├── src/
│   ├── main.c
│   ├── arithmetic.c
│   ├── memory.c
│   ├── io.c
│   └── memory_internal.h  # private helpers for memory.c only
├── tests/
│   ├── test_arithmetic.c
│   └── test_memory.c
├── build/
├── Makefile
└── README.md`,
    },
  },
  {
    slug: "makefiles-and-build-systems",
    title: "Makefiles & Build Systems",
    description:
      "Automate compilation and linking with Make and understand modern alternatives.",
    duration: "15 min",
    order: 15,
    category: "advanced",
    sections: [
      {
        title: "Why use a build system?",
        content:
          "Typing long gcc commands with multiple files, flags, and libraries gets old fast — and error-prone. A Makefile describes your build once; Make figures out what needs recompiling based on what changed.",
      },
      {
        title: "A minimal Makefile",
        content:
          "Make runs recipes when targets are out of date. The first target is the default goal.",
        code: `# Makefile
CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -Iinclude

myapp: src/main.c src/utils.c
\t$(CC) $(CFLAGS) $^ -o $@

# $^ = all prerequisites (source files)
# $@ = the target (myapp)
# \\t before $(CC) is a literal tab — required by Make`,
        tip: "Recipe lines must start with a tab character, not spaces. Editors that auto-convert tabs to spaces break Makefiles silently.",
      },
      {
        title: "Separate compile and link steps",
        content:
          "Compiling each .c file to a .o object file first means only changed files recompile — much faster on large projects.",
        code: `# Makefile
CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -Iinclude
BUILD = build

SRCS = src/main.c src/core.c src/utils.c
OBJS = $(SRCS:src/%.c=$(BUILD)/%.o)

$(BUILD)/myapp: $(OBJS)
\t$(CC) $(OBJS) -o $@

$(BUILD)/%.o: src/%.c
\t@mkdir -p $(BUILD)
\t$(CC) $(CFLAGS) -c $< -o $@

# $< = the first prerequisite (the .c file)

clean:
\trm -rf $(BUILD)

.PHONY: clean   # clean is not a real file`,
      },
      {
        title: "Variables and pattern rules",
        content:
          "Makefiles use variables to avoid repetition. Pattern rules like $(BUILD)/%.o: src/%.c generalize the compile step for any matching file pair.",
      },
      {
        title: "Building with libraries",
        content:
          "When linking against a static library, tell the linker where to find it with -L and which library with -l (the lib prefix and .a suffix are added automatically).",
        code: `# Link against build/libmyproject.a
$(BUILD)/myapp: $(OBJS) build/libmyproject.a
\t$(CC) $(OBJS) -Lbuild -lmyproject -o $@

# Build the static library
build/libmyproject.a: $(BUILD)/core.o $(BUILD)/utils.o
\tar rcs $@ $^`,
      },
      {
        title: "Modern alternatives",
        content:
          "Make is ubiquitous but not the only option. As projects grow, teams often adopt:\n\n• CMake — generates Makefiles or IDE projects from a portable config\n• Meson — fast, readable build definitions with Ninja backend\n• Autotools — classic for Unix packages (configure && make && make install)\n\nFor learning and small projects, a hand-written Makefile is perfect. Reach for CMake when you need cross-platform IDE support or dependency management.",
        tip: "Start simple. A 20-line Makefile you understand beats a 200-line CMake config you don't.",
      },
    ],
    exercise: {
      prompt:
        "Write a Makefile that compiles src/main.c and src/greet.c into build/app, using -Wall -Wextra and an include/ directory.",
      hint: "Use a pattern rule for .o files, or list both sources in one gcc command for a simpler first version.",
      solution: `CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -Iinclude
BUILD = build

$(BUILD)/app: src/main.c src/greet.c
\t@mkdir -p $(BUILD)
\t$(CC) $(CFLAGS) $^ -o $@

clean:
\trm -rf $(BUILD)

.PHONY: clean`,
    },
  },
  {
    slug: "embedded-introduction",
    title: "Introduction to Embedded C",
    description:
      "Understand how embedded programming differs from desktop C development.",
    duration: "12 min",
    order: 16,
    category: "embedded",
    sections: [
      {
        title: "What is embedded programming?",
        content:
          "Embedded systems are computers built into other devices — thermostats, car ECUs, medical monitors, IoT sensors. They run dedicated firmware on microcontrollers (MCUs) with limited RAM, flash, and no operating system (or a minimal RTOS).\n\nC dominates embedded development because it gives direct hardware access, predictable performance, and small binary sizes.",
      },
      {
        title: "Constraints you don't have on a PC",
        content:
          "Embedded C programmers work under tight constraints:\n\n• Kilobytes of RAM, not gigabytes\n• No malloc in many projects — static allocation only\n• No filesystem or console by default\n• Power consumption matters\n• Code must be deterministic for real-time deadlines\n\nEvery byte and every cycle counts.",
      },
      {
        title: "Typical toolchain",
        content:
          "Instead of gcc on your laptop targeting x86, you cross-compile for ARM Cortex-M, AVR, or RISC-V using a board-specific toolchain:",
        code: `# ARM Cortex-M (example with arm-none-eabi-gcc)
arm-none-eabi-gcc -mcpu=cortex-m4 -mthumb \\
    -T linker_script.ld \\
    -nostartfiles \\
    main.c startup.c \\
    -o firmware.elf

# Flash to the board
openocd -f board.cfg -c "program firmware.elf verify reset exit"`,
        tip: "Vendor SDKs (STM32 HAL, ESP-IDF, nRF SDK) wrap hardware setup, but the underlying concepts are the same.",
      },
      {
        title: "The volatile keyword",
        content:
          "Hardware registers change outside your program's control. The compiler may optimize away reads/writes it thinks are redundant. volatile tells the compiler: this memory can change unexpectedly — always read/write it exactly as written.",
        code: `#define LED_REG  (*(volatile uint32_t *)0x40020014)

void blink(void) {
    LED_REG = 1;   // turn on  — compiler won't skip this
    delay_ms(500);
    LED_REG = 0;   // turn off
    delay_ms(500);
}`,
        warning:
          "volatile prevents optimization — it does NOT provide thread safety or atomicity. Use it for hardware registers, not as a general concurrency tool.",
      },
      {
        title: "Fixed-width integer types",
        content:
          "On embedded targets, int might be 16 or 32 bits depending on the MCU. Use stdint.h types for portable, explicit sizes:",
        code: `#include <stdint.h>

uint8_t  sensor_id;    // exactly 8 bits, unsigned
int16_t  temperature;    // exactly 16 bits, signed
uint32_t timestamp_ms;   // exactly 32 bits
uint64_t serial_number;  // exactly 64 bits`,
      },
    ],
    exercise: {
      prompt:
        "Declare a volatile uint32_t pointer to a status register at address 0x40001000 and write a function that waits until bit 0 is set.",
      hint: "Use bitwise AND to check a flag: if (*STATUS_REG & 0x1) break;",
      solution: `#include <stdint.h>

#define STATUS_REG  (*(volatile uint32_t *)0x40001000)

void wait_for_ready(void) {
    while ((*STATUS_REG & 0x1) == 0) {
        // spin until ready bit is set
    }
}`,
    },
  },
  {
    slug: "memory-mapped-io",
    title: "Memory-Mapped I/O & Registers",
    description:
      "Read and write hardware directly through memory addresses.",
    duration: "15 min",
    order: 17,
    category: "embedded",
    sections: [
      {
        title: "How hardware appears in memory",
        content:
          "Microcontrollers map peripheral hardware (GPIO, UART, timers, ADC) into the address space. Reading or writing a specific address controls real hardware — this is memory-mapped I/O.\n\nYou don't call functions to toggle a pin; you set bits in a register.",
      },
      {
        title: "GPIO example",
        content:
          "General-Purpose Input/Output pins can be configured as input or output, then driven high or low. Register addresses come from the MCU datasheet.",
        code: `// STM32-style GPIO (simplified for illustration)
#define GPIOA_MODER  (*(volatile uint32_t *)0x48000000)
#define GPIOA_ODR    (*(volatile uint32_t *)0x48000014)

// Set pin 5 as output (mode = 01)
#define PIN 5
GPIOA_MODER |= (1 << (PIN * 2));

// Turn pin 5 on
GPIOA_ODR |= (1 << PIN);

// Turn pin 5 off
GPIOA_ODR &= ~(1 << PIN);`,
        tip: "Real projects use vendor headers (stm32f4xx.h) with named constants instead of raw hex addresses.",
      },
      {
        title: "Bit manipulation essentials",
        content:
          "Embedded C relies heavily on bitwise operations to set, clear, and test individual bits in registers:",
        code: `#define BIT(n)  (1U << (n))

// Set bit 3
reg |= BIT(3);

// Clear bit 3
reg &= ~BIT(3);

// Toggle bit 3
reg ^= BIT(3);

// Test bit 3
if (reg & BIT(3)) { /* bit is set */ }

// Set multiple bits with a mask
reg = (reg & ~0xFF) | (value & 0xFF);  // write lower 8 bits`,
      },
      {
        title: "Structured register access",
        content:
          "Raw pointers work, but struct-based register maps are clearer and less error-prone for complex peripherals:",
        code: `typedef struct {
    volatile uint32_t MODER;
    volatile uint32_t OTYPER;
    volatile uint32_t OSPEEDR;
    volatile uint32_t PUPDR;
    volatile uint32_t IDR;
    volatile uint32_t ODR;
} GPIO_TypeDef;

#define GPIOA  ((GPIO_TypeDef *)0x48000000)

// Configure and set pin 5
GPIOA->MODER  |= (1 << 10);   // pin 5 → output
GPIOA->ODR    |= (1 << 5);    // pin 5 → high`,
      },
      {
        title: "Reading sensors with ADC",
        content:
          "Analog-to-Digital Converters translate voltage levels into numbers. The pattern is: configure, start conversion, wait for completion, read result.",
        code: `#define ADC1_SR   (*(volatile uint32_t *)0x40012000)
#define ADC1_DR   (*(volatile uint32_t *)0x4001204C)

uint16_t read_adc(void) {
    start_conversion();
    while ((ADC1_SR & 0x2) == 0) { /* wait for EOC flag */ }
    return (uint16_t)(ADC1_DR & 0xFFF);  // 12-bit result
}`,
      },
    ],
    exercise: {
      prompt:
        "Write functions gpio_set_pin and gpio_clear_pin that take a GPIO_TypeDef pointer and pin number, using bitwise operations.",
      hint: "Use reg->ODR |= (1 << pin) to set and reg->ODR &= ~(1 << pin) to clear.",
      solution: `void gpio_set_pin(GPIO_TypeDef *gpio, uint8_t pin) {
    gpio->ODR |= (1U << pin);
}

void gpio_clear_pin(GPIO_TypeDef *gpio, uint8_t pin) {
    gpio->ODR &= ~(1U << pin);
}`,
    },
  },
  {
    slug: "interrupts-and-timing",
    title: "Interrupts & Real-Time Timing",
    description:
      "Respond to hardware events instantly and meet timing deadlines.",
    duration: "15 min",
    order: 18,
    category: "embedded",
    sections: [
      {
        title: "What are interrupts?",
        content:
          "An interrupt pauses normal execution to handle an urgent event — a button press, timer expiry, or data received on UART. The CPU jumps to an Interrupt Service Routine (ISR), runs it, then returns to where it was.\n\nThis lets your main loop stay simple while hardware events get immediate attention.",
      },
      {
        title: "Interrupt Service Routines",
        content:
          "ISRs must be fast and minimal. Don't printf, don't malloc, don't block. Set a flag and defer heavy work to the main loop.",
        code: `volatile uint8_t button_pressed = 0;

// ISR — keep this short!
void EXTI0_IRQHandler(void) {
    button_pressed = 1;
    clear_exti_flag(0);
}

int main(void) {
    init_gpio();
    init_exti();
    enable_interrupts();

    while (1) {
        if (button_pressed) {
            button_pressed = 0;
            handle_button();  // heavy work here, not in ISR
        }
        low_power_sleep();
    }
}`,
        warning:
          "Never call blocking functions inside an ISR. Long ISRs delay other interrupts and can cause missed events.",
      },
      {
        title: "Hardware timers",
        content:
          "Timers generate precise delays and periodic events without busy-wait loops that waste CPU cycles:",
        code: `// Configure timer for 1 ms tick at 16 MHz
void timer_init_1ms(void) {
    // prescaler = 15999 → 16 MHz / 16000 = 1 kHz (1 ms per tick)
    TIM2->PSC  = 15999;
    TIM2->ARR  = 0;
    TIM2->DIER = 0x1;   // enable update interrupt
    TIM2->CR1  = 0x1;   // start timer
}

volatile uint32_t tick_count = 0;

void TIM2_IRQHandler(void) {
    tick_count++;
    TIM2->SR = 0;  // clear interrupt flag
}`,
      },
      {
        title: "Real-time constraints",
        content:
          "Hard real-time systems must meet deadlines every time (airbag controller). Soft real-time systems tolerate occasional misses (audio playback).\n\nMeasure worst-case execution time (WCET) for critical paths. Use timers and logic analyzers to verify timing, not guesswork.",
        tip: "Disable interrupts briefly with care when updating shared data between ISR and main loop, or use atomic operations on supported platforms.",
      },
    ],
    exercise: {
      prompt:
        "Write a debounce pattern: an ISR sets a flag on button press, and main() waits 50 ms before reading the button state.",
      hint: "Use tick_count from a 1 ms timer to measure elapsed time before acting on the flag.",
      solution: `volatile uint8_t debounce_pending = 0;
volatile uint32_t debounce_start = 0;

void BTN_IRQHandler(void) {
    debounce_pending = 1;
    debounce_start = tick_count;
}

int main(void) {
    timer_init_1ms();
    while (1) {
        if (debounce_pending &&
            (tick_count - debounce_start) >= 50) {
            debounce_pending = 0;
            if (read_button()) handle_press();
        }
    }
}`,
    },
  },
  {
    slug: "processes-and-memory",
    title: "Processes & Memory Layout",
    description:
      "How the OS creates processes and organizes virtual memory.",
    duration: "15 min",
    order: 19,
    category: "operating-systems",
    sections: [
      {
        title: "What is a process?",
        content:
          "A process is a running program with its own virtual address space, file descriptors, environment, and at least one thread of execution. The OS kernel manages processes — creating, scheduling, and isolating them from each other.\n\nWhen you run ./myapp, the shell asks the kernel to load the executable into a new process.",
      },
      {
        title: "Creating processes with fork and exec",
        content:
          "fork() duplicates the current process. The child gets a copy of the parent's memory (copy-on-write). exec() replaces the child's program image with a new executable.",
        code: `#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    pid_t pid = fork();

    if (pid < 0) {
        perror("fork");
        return 1;
    }

    if (pid == 0) {
        // Child process
        execl("/bin/ls", "ls", "-l", NULL);
        perror("exec");  // only reached if exec fails
        return 1;
    }

    // Parent waits for child to finish
    int status;
    waitpid(pid, &status, 0);
    printf("Child exited with status %d\\n", WEXITSTATUS(status));
    return 0;
}`,
        tip: "After fork(), the child and parent run concurrently. Use wait() or waitpid() so the parent doesn't become a zombie if the child exits first.",
      },
      {
        title: "Virtual memory layout",
        content:
          "Each process sees a private virtual address space. Typical layout on Linux x86-64:",
        code: `High addresses
┌─────────────────┐
│     Stack       │  ← grows downward (local vars, call frames)
│        ↓        │
│                 │
│        ↑        │
│     Heap        │  ← grows upward (malloc)
├─────────────────┤
│  BSS (uninit)   │  ← zero-initialized globals
│  Data (init)    │  ← initialized globals
│  Text (code)    │  ← read-only program instructions
└─────────────────┘
Low addresses`,
      },
      {
        title: "Stack vs. heap in OS context",
        content:
          "The stack is managed automatically — each function call pushes a frame, return pops it. The heap (via malloc) requires manual free. Memory leaks and use-after-free in long-running processes are serious bugs the OS won't fix for you.\n\nThe kernel tracks each process's memory usage and can kill it (OOM killer) if it exceeds available RAM.",
        warning:
          "fork() copies the address space. Large parent processes make fork expensive. Linux uses copy-on-write pages so only modified pages are actually duplicated.",
      },
    ],
    exercise: {
      prompt:
        "Write a program that forks two children: one runs ls, one runs pwd. The parent waits for both.",
      hint: "Call fork() twice (or fork in a loop). Store each child's pid and waitpid on both.",
      solution: `#include <unistd.h>
#include <sys/wait.h>
#include <stdio.h>

int main(void) {
    pid_t p1 = fork();
    if (p1 == 0) { execlp("ls", "ls", NULL); return 1; }

    pid_t p2 = fork();
    if (p2 == 0) { execlp("pwd", "pwd", NULL); return 1; }

    waitpid(p1, NULL, 0);
    waitpid(p2, NULL, 0);
    return 0;
}`,
    },
  },
  {
    slug: "system-calls",
    title: "System Calls & the POSIX API",
    description:
      "Interact with the kernel through files, I/O, and process control.",
    duration: "15 min",
    order: 20,
    category: "operating-systems",
    sections: [
      {
        title: "User space vs. kernel space",
        content:
          "Your C program runs in user space with restricted privileges. When it needs to read a file, allocate memory, or create a process, it makes a system call — a controlled entry point into the kernel.\n\nThe C standard library (libc) wraps syscalls with familiar functions like open(), read(), write(), and fork().",
      },
      {
        title: "Everything is a file",
        content:
          "Unix treats many resources as file descriptors — integers indexing open files, sockets, pipes, and devices. open/read/write/close work on all of them.",
        code: `#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>

int main(void) {
    int fd = open("data.txt", O_RDONLY);
    if (fd < 0) { perror("open"); return 1; }

    char buf[256];
    ssize_t n = read(fd, buf, sizeof(buf) - 1);
    if (n > 0) {
        buf[n] = '\\0';
        printf("Read: %s", buf);
    }

    close(fd);
    return 0;
}`,
      },
      {
        title: "File permissions and stat",
        content:
          "The stat system call retrieves metadata — size, permissions, modification time:",
        code: `#include <sys/stat.h>
#include <stdio.h>

void print_info(const char *path) {
    struct stat st;
    if (stat(path, &st) != 0) { perror("stat"); return; }

    printf("Size:  %ld bytes\\n", st.st_size);
    printf("Mode:  %o\\n", st.st_mode & 0777);
    printf("Owner UID: %d\\n", st.st_uid);
}`,
      },
      {
        title: "Pipes for inter-process communication",
        content:
          "A pipe connects two processes — one writes, one reads. Combined with fork(), it's the foundation of shell pipelines.",
        code: `#include <unistd.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    int fd[2];
    pipe(fd);

    pid_t pid = fork();
    if (pid == 0) {
        close(fd[0]);  // child closes read end
        const char *msg = "Hello from child\\n";
        write(fd[1], msg, strlen(msg));
        close(fd[1]);
        return 0;
    }

    close(fd[1]);  // parent closes write end
    char buf[64];
    ssize_t n = read(fd[0], buf, sizeof(buf) - 1);
    if (n > 0) { buf[n] = '\\0'; printf("Parent got: %s", buf); }
    close(fd[0]);
    wait(NULL);
    return 0;
}`,
        tip: "Standard I/O (printf/fprintf) uses buffered I/O. For pipes and low-level control, use read/write directly on file descriptors.",
      },
    ],
    exercise: {
      prompt:
        "Write a program that copies one file to another using open, read, and write in a loop (like cp).",
      hint: "Open source O_RDONLY, dest O_WRONLY|O_CREAT|O_TRUNC with mode 0644. Read into a buffer, write until n == 0.",
      solution: `#include <fcntl.h>
#include <unistd.h>
#include <stdio.h>

int main(int argc, char *argv[]) {
    if (argc != 3) return 1;
    int src = open(argv[1], O_RDONLY);
    int dst = open(argv[2], O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (src < 0 || dst < 0) return 1;

    char buf[4096];
    ssize_t n;
    while ((n = read(src, buf, sizeof(buf))) > 0)
        write(dst, buf, n);

    close(src);
    close(dst);
    return 0;
}`,
    },
  },
  {
    slug: "threads-and-synchronization",
    title: "Threads & Synchronization",
    description:
      "Run concurrent tasks safely with pthreads, mutexes, and condition variables.",
    duration: "15 min",
    order: 21,
    category: "operating-systems",
    sections: [
      {
        title: "Processes vs. threads",
        content:
          "A process has isolated memory. Threads within a process share the same address space — heap, globals, and open files — but have their own stack and registers.\n\nThreads are lighter than processes and ideal for concurrent work inside one application (web server handling multiple requests, parallel computation).",
      },
      {
        title: "Creating threads with pthreads",
        content:
          "POSIX threads (pthreads) is the standard threading API on Unix. Compile with -pthread.",
        code: `#include <pthread.h>
#include <stdio.h>

void *worker(void *arg) {
    int id = *(int *)arg;
    printf("Thread %d running\\n", id);
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    int id1 = 1, id2 = 2;

    pthread_create(&t1, NULL, worker, &id1);
    pthread_create(&t2, NULL, worker, &id2);

    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("Both threads done\\n");
    return 0;
}`,
      },
      {
        title: "Race conditions and mutexes",
        content:
          "When two threads access shared data simultaneously, you get race conditions — unpredictable results. A mutex (mutual exclusion lock) ensures only one thread accesses critical data at a time.",
        code: `#include <pthread.h>
#include <stdio.h>

int counter = 0;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

void *increment(void *arg) {
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, increment, NULL);
    pthread_create(&t2, NULL, increment, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("Counter: %d\\n", counter);  // always 200000
    return 0;
}`,
        warning:
          "Forgetting to unlock a mutex causes deadlock. Always pair lock with unlock, even on error paths.",
      },
      {
        title: "Condition variables",
        content:
          "Mutexes guard data. Condition variables let threads wait for a condition to become true — like a producer signaling that new data is ready.",
        code: `pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t  data_ready = PTHREAD_COND_INITIALIZER;
int buffer = 0;
int ready = 0;

void *consumer(void *arg) {
    pthread_mutex_lock(&lock);
    while (!ready)
        pthread_cond_wait(&data_ready, &lock);
    printf("Got: %d\\n", buffer);
    pthread_mutex_unlock(&lock);
    return NULL;
}

void *producer(void *arg) {
    pthread_mutex_lock(&lock);
    buffer = 42;
    ready = 1;
    pthread_cond_signal(&data_ready);
    pthread_mutex_unlock(&lock);
    return NULL;
}`,
        tip: "Always wait in a while loop, not if — spurious wakeups can occur on some platforms.",
      },
    ],
    exercise: {
      prompt:
        "Create a thread-safe counter struct with increment and get methods protected by a mutex.",
      hint: "Embed pthread_mutex_t inside the struct. Lock in each method before touching count.",
      solution: `#include <pthread.h>

typedef struct {
    int count;
    pthread_mutex_t lock;
} SafeCounter;

void counter_init(SafeCounter *c) {
    c->count = 0;
    pthread_mutex_init(&c->lock, NULL);
}

void counter_increment(SafeCounter *c) {
    pthread_mutex_lock(&c->lock);
    c->count++;
    pthread_mutex_unlock(&c->lock);
}

int counter_get(SafeCounter *c) {
    pthread_mutex_lock(&c->lock);
    int val = c->count;
    pthread_mutex_unlock(&c->lock);
    return val;
}`,
    },
  },
];

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((l) => l.slug === slug);
}

export function getLessonsByCategory(category: LessonCategory): Lesson[] {
  return lessons.filter((l) => l.category === category);
}

export const beginnerLessons = getLessonsByCategory("beginner");
export const advancedLessons = getLessonsByCategory("advanced");
export const embeddedLessons = getLessonsByCategory("embedded");
export const operatingSystemsLessons = getLessonsByCategory("operating-systems");

export function getAdjacentLessons(slug: string): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const index = lessons.findIndex((l) => l.slug === slug);
  return {
    prev: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}
