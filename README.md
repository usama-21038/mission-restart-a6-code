## Question answers

1. What is the difference between null and undefined?
  Answer:JavaScript এ null আর undefined এই দুটোই empty value, কিন্তু এই দুইটার অর্থ আলাদা।
   ->undefined মানে হল value assign করা হয় নাই। আর null মানে হলো ইচ্ছাকৃতভাবে empty value assign করা।

2. What is the use of the map() function in JavaScript? How is it different from forEach() ?
 Answer: map() হলো একটি array method যা প্রতিটি element এর উপর loop চালায় এবং নতুন একটি array return করে। original array এর কোন change করে না।
 
 অপরদিকে forEach() হলো একটি array method যা প্রতিটি element এর উপর loop চালায় কিন্তু কিছু return করে না।

3. What is the difference between == and ===?
  Answer: == Condition check করার সময় datatype সহ check করে না।
  অপরদিকে
   === Condition check করার সময় datatype সহ check করে।

4. What is the significance of async/await in fetching API data?
  Answer:
        async function কে Promise return করায়,অপরদিকে
        await Promise resolve না হওয়া পর্যন্ত wait করে।

5. Explain the concept of Scope in JavaScript (Global, Function, Block).
  Answer:
    Scope মানে হল কোন জায়গা থেকে variable ব্যবহার করা যাবে।
      3 types of scope in JS
        1. Global Scope: যে variable function or block এর বাইরে declare করা হয়,  সেটা global scope।
        2. Function Scope: যে variable function এর এর ভিতরে declare করা হয়, যা শুধু সেই function-এর ভিতরেই কাজ করবে।
        3. Block Scope: যে variable {} curly bracket এর ভিতরে declare করা হয়।