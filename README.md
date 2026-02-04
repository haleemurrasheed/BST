# Binary Search Tree (BST) - Complete Guide and Implementation



---

## 📚 Table of Contents

1. [What is a Binary Search Tree?](#1-what-is-a-binary-search-tree)
2. [Understanding the Node](#2-the-node-class)
3. [Understanding the Tree](#3-the-tree-class)
4. [Building the Tree](#4-building-the-tree---buildtreearray)
5. [Tree Operations](#5-tree-operations)
6. [Tree Traversals](#6-tree-traversals)
7. [Tree Properties](#7-tree-properties)
8. [How to Run](#10-how-to-run)

---

## 1. What is a Binary Search Tree?

### Simple Explanation

Imagine a family tree, but with rules:
- Each person (node) can have **at most 2 children**: left child and right child
- **Left child** must be **smaller** than the parent
- **Right child** must be **larger** than the parent

### Example

```
       50
      /  \
    30    70
   /  \   /  \
  20  40 60  80
```

In this tree:
- 50 is the root (top)
- 30 and 70 are children of 50
- 30 < 50 < 70 (the rule is maintained!)

### Why Use BST?

- **Fast searching**: O(log n) time
- **Ordered data**: In-order traversal gives sorted values
- **Efficient insertion/deletion**: O(log n) time

---

## 2. The Node Class

### What is a Node?

A node is like a box that holds:
1. **Data** (the actual number/value)
2. **Left pointer** (connection to left child)
3. **Right pointer** (connection to right child)

### Code

```javascript
class Node {
  constructor(data) {
    this.data = data;      // The value stored
    this.left = null;      // Left child (starts empty)
    this.right = null;     // Right child (starts empty)
  }
}
```

### Example

```javascript
const node1 = new Node(50);
// Now node1 looks like: { data: 50, left: null, right: null }
```

---

## 3. The Tree Class

### What is the Tree?

The tree is like a container that:
- Holds the **root** (the topmost node)
- Has methods to manipulate the tree (insert, delete, search, etc.)

### Basic Structure

```javascript
class Tree {
  constructor(array) {
    // Remove duplicates and sort the array
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(sortedArray);
  }

  buildTree(array) {
    // Implementation coming next...
  }
}
```

---

## 4. Building the Tree - `buildTree(array)`

### The Goal

Take an array like `[1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]` and create a **balanced** BST.

### Steps

1. Remove duplicates → `[1, 3, 4, 5, 7, 8, 9, 23, 67, 324, 6345]`
2. Sort the array → Already sorted above
3. Pick the **middle element** as root (this keeps the tree balanced!)
4. Recursively do the same for left and right halves

### Why Middle Element?

If we pick the middle, half the elements go left, half go right → **balanced tree**!

### Code

```javascript
buildTree(array) {
  // Base case: empty array returns null
  if (array.length === 0) return null;

  // Find the middle index
  const mid = Math.floor(array.length / 2);
  
  // Create the root node with middle element
  const root = new Node(array[mid]);
  
  // Recursively build left subtree (elements before mid)
  root.left = this.buildTree(array.slice(0, mid));
  
  // Recursively build right subtree (elements after mid)
  root.right = this.buildTree(array.slice(mid + 1));
  
  return root;
}
```

### Visual Example

Array: `[1, 3, 4, 5, 7, 8, 9]`

- Mid = 3 (index), value = **5** → Root
- Left half: `[1, 3, 4]` → Mid = **3** → Left child of 5
- Right half: `[7, 8, 9]` → Mid = **8** → Right child of 5

Result:
```
       5
      / \
     3   8
    / \ / \
   1  4 7  9
```

---

## 5. Tree Operations

### A. `includes(value)` - Search for a Value

**Goal:** Check if a value exists in the tree.

**Logic:**
- Start at root
- If value < current node → go left
- If value > current node → go right
- If value === current node → Found it!
- If we reach null → Not found

**Code:**

```javascript
includes(value) {
  return this._includesHelper(this.root, value);
}

_includesHelper(node, value) {
  // Base case: reached end of tree
  if (node === null) return false;
  
  // Found it!
  if (node.data === value) return true;
  
  // Search left or right based on value
  if (value < node.data) {
    return this._includesHelper(node.left, value);
  } else {
    return this._includesHelper(node.right, value);
  }
}
```

**Example:**

Searching for 6 in this tree:
```
       5
      / \
     3   8
        /
       6
```

Process: 6 > 5 → go right → 6 < 8 → go left → Found 6! ✓

---

### B. `insert(value)` - Add a New Node

**Goal:** Add a new value to the tree while keeping BST property.

**Logic:**
- If value < current node → go left
- If value > current node → go right
- When we find an empty spot (null) → place the new node there
- If value already exists → do nothing

**Code:**

```javascript
insert(value) {
  this.root = this._insertHelper(this.root, value);
}

_insertHelper(node, value) {
  // Base case: found empty spot
  if (node === null) {
    return new Node(value);
  }
  
  // Duplicate found, do nothing
  if (node.data === value) {
    return node;
  }
  
  // Go left or right
  if (value < node.data) {
    node.left = this._insertHelper(node.left, value);
  } else {
    node.right = this._insertHelper(node.right, value);
  }
  
  return node;
}
```

**Example:**

Insert 6 into this tree:
```
       5
      / \
     3   8
```

Process:
1. 6 > 5 → go right
2. 6 < 8 → go left
3. Empty spot → place 6 here

Result:
```
       5
      / \
     3   8
        /
       6
```

---

### C. `deleteItem(value)` - Remove a Node

**This is the Tricky One!** We have 3 cases:

**Case 1: Node has NO children (leaf node)**
- Just remove it

**Case 2: Node has ONE child**
- Replace the node with its child

**Case 3: Node has TWO children**
- Find the smallest value in the right subtree (or largest in left subtree)
- Replace the node's value with that
- Delete that smallest node

**Code:**

```javascript
deleteItem(value) {
  this.root = this._deleteHelper(this.root, value);
}

_deleteHelper(node, value) {
  // Base case: value not found
  if (node === null) return null;
  
  // Find the node to delete
  if (value < node.data) {
    node.left = this._deleteHelper(node.left, value);
  } else if (value > node.data) {
    node.right = this._deleteHelper(node.right, value);
  } else {
    // Found the node to delete!
    
    // Case 1: No children (leaf node)
    if (node.left === null && node.right === null) {
      return null;
    }
    
    // Case 2: One child
    if (node.left === null) return node.right;
    if (node.right === null) return node.left;
    
    // Case 3: Two children
    // Find the minimum value in the right subtree
    const minRight = this._findMin(node.right);
    node.data = minRight.data;
    node.right = this._deleteHelper(node.right, minRight.data);
  }
  
  return node;
}

_findMin(node) {
  while (node.left !== null) {
    node = node.left;
  }
  return node;
}
```

**Visual Example - Case 3:**

Delete 50 from:
```
       50
      /  \
    30    70
         /  \
        60  80
```

Process:
1. Find minimum in right subtree: 60
2. Replace 50 with 60
3. Delete the original 60 node

Result:
```
       60
      /  \
    30    70
            \
            80
```

---

## 6. Tree Traversals

### What is Traversal?

Visiting every node in the tree in a specific order.

---

### A. Level Order (Breadth-First)

**Logic:** Visit level by level, left to right.

**Example Tree:**
```
       50
      /  \
    30    70
   /  \
  20  40
```

**Level Order Result:** 50, 30, 70, 20, 40

**How it Works:**
1. Start with root in a queue
2. While queue is not empty:
   - Remove first element
   - Process it
   - Add its children to queue

**Code:**

```javascript
levelOrderForEach(callback) {
  if (!callback) {
    throw new Error('Callback is required');
  }
  
  if (this.root === null) return;
  
  const queue = [this.root]; // Use array as queue
  
  while (queue.length > 0) {
    const node = queue.shift(); // Remove first element
    callback(node.data);        // Call the callback
    
    // Add children to queue
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
}
```

---

### B. In-Order Traversal (Left → Root → Right)

**Result:** Values in ascending order!

**Example:** For tree above: 20, 30, 40, 50, 70

**Code:**

```javascript
inOrderForEach(callback) {
  if (!callback) {
    throw new Error('Callback is required');
  }
  this._inOrderHelper(this.root, callback);
}

_inOrderHelper(node, callback) {
  if (node === null) return;
  
  this._inOrderHelper(node.left, callback);   // Left
  callback(node.data);                         // Root
  this._inOrderHelper(node.right, callback);  // Right
}
```

**Why it's useful:** Gets all values in sorted order!

---

### C. Pre-Order Traversal (Root → Left → Right)

**Result:** 50, 30, 20, 40, 70

**Code:**

```javascript
preOrderForEach(callback) {
  if (!callback) {
    throw new Error('Callback is required');
  }
  this._preOrderHelper(this.root, callback);
}

_preOrderHelper(node, callback) {
  if (node === null) return;
  
  callback(node.data);                         // Root
  this._preOrderHelper(node.left, callback);   // Left
  this._preOrderHelper(node.right, callback);  // Right
}
```

**Why it's useful:** Good for copying trees or creating prefix expressions.

---

### D. Post-Order Traversal (Left → Right → Root)

**Result:** 20, 40, 30, 70, 50

**Code:**

```javascript
postOrderForEach(callback) {
  if (!callback) {
    throw new Error('Callback is required');
  }
  this._postOrderHelper(this.root, callback);
}

_postOrderHelper(node, callback) {
  if (node === null) return;
  
  this._postOrderHelper(node.left, callback);   // Left
  this._postOrderHelper(node.right, callback);  // Right
  callback(node.data);                          // Root
}
```

**Why it's useful:** Good for deleting trees or evaluating postfix expressions.

---

## 7. Tree Properties

### A. `height(value)` - Height of a Node

**Height:** Number of edges from the node to the deepest leaf.

**Example:**
```
       50  ← height = 2
      /  \
    30    70  ← height = 1
   /  \
  20  40  ← height = 0 (leaf nodes)
```

**Code:**

```javascript
height(value) {
  const node = this._findNode(this.root, value);
  if (!node) return undefined;
  return this._calculateHeight(node);
}

_findNode(node, value) {
  if (node === null) return null;
  if (node.data === value) return node;
  
  if (value < node.data) {
    return this._findNode(node.left, value);
  } else {
    return this._findNode(node.right, value);
  }
}

_calculateHeight(node) {
  if (node === null) return -1; // Empty tree has height -1
  
  const leftHeight = this._calculateHeight(node.left);
  const rightHeight = this._calculateHeight(node.right);
  
  return Math.max(leftHeight, rightHeight) + 1;
}
```

---

### B. `depth(value)` - Depth of a Node

**Depth:** Number of edges from root to the node.

**Example:**
```
       50  ← depth = 0 (root always has depth 0)
      /  \
    30    70  ← depth = 1
   /  \
  20  40  ← depth = 2
```

**Code:**

```javascript
depth(value) {
  return this._calculateDepth(this.root, value, 0);
}

_calculateDepth(node, value, currentDepth) {
  if (node === null) return undefined;
  if (node.data === value) return currentDepth;
  
  if (value < node.data) {
    return this._calculateDepth(node.left, value, currentDepth + 1);
  } else {
    return this._calculateDepth(node.right, value, currentDepth + 1);
  }
}
```

---

### C. `isBalanced()` - Check if Tree is Balanced

**Balanced Tree:** For every node, the height difference between left and right subtrees ≤ 1.

**Balanced Example:**
```
       50
      /  \
    30    70
   /  \
  20  40
```
Height difference at 50: |2 - 1| = 1 ✓

**Unbalanced Example:**
```
       50
      /  
    30    
   /  
  20  
 /
10
```
Height difference at 50: |3 - 0| = 3 ✗

**Code:**

```javascript
isBalanced() {
  return this._checkBalance(this.root) !== -1;
}

_checkBalance(node) {
  if (node === null) return 0;
  
  const leftHeight = this._checkBalance(node.left);
  if (leftHeight === -1) return -1; // Left subtree unbalanced
  
  const rightHeight = this._checkBalance(node.right);
  if (rightHeight === -1) return -1; // Right subtree unbalanced
  
  // Check if current node is balanced
  if (Math.abs(leftHeight - rightHeight) > 1) {
    return -1; // Unbalanced
  }
  
  return Math.max(leftHeight, rightHeight) + 1;
}
```

**Important:** We must check EVERY node, not just the root!

---

### D. `rebalance()` - Rebalance the Tree

**Strategy:** Get all values in order, then rebuild the tree.

**Code:**

```javascript
rebalance() {
  const values = [];
  this.inOrderForEach(value => values.push(value));
  this.root = this.buildTree(values);
}
```

**How it works:**
1. Use in-order traversal to get sorted array
2. Use `buildTree()` to create a balanced tree from sorted array

---

## 8. Complete Implementation Code

Here's the complete, ready-to-use code:

```javascript
// ============================================
// BINARY SEARCH TREE - COMPLETE IMPLEMENTATION
// ============================================

// ============================================
// 1. NODE CLASS
// ============================================
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

// ============================================
// 2. TREE CLASS
// ============================================
class Tree {
  constructor(array) {
    // Remove duplicates using Set and sort the array
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);
    this.root = this.buildTree(sortedArray);
  }

  // ============================================
  // 3. BUILD TREE - Creates a balanced BST
  // ============================================
  buildTree(array) {
    if (array.length === 0) return null;

    const mid = Math.floor(array.length / 2);
    const root = new Node(array[mid]);

    root.left = this.buildTree(array.slice(0, mid));
    root.right = this.buildTree(array.slice(mid + 1));

    return root;
  }

  // ============================================
  // 4. INCLUDES - Search for a value
  // ============================================
  includes(value) {
    return this._includesHelper(this.root, value);
  }

  _includesHelper(node, value) {
    if (node === null) return false;
    if (node.data === value) return true;

    if (value < node.data) {
      return this._includesHelper(node.left, value);
    } else {
      return this._includesHelper(node.right, value);
    }
  }

  // ============================================
  // 5. INSERT - Add a new node
  // ============================================
  insert(value) {
    this.root = this._insertHelper(this.root, value);
  }

  _insertHelper(node, value) {
    // Base case: found empty spot
    if (node === null) {
      return new Node(value);
    }

    // Duplicate found, do nothing
    if (node.data === value) {
      return node;
    }

    // Go left or right based on value
    if (value < node.data) {
      node.left = this._insertHelper(node.left, value);
    } else {
      node.right = this._insertHelper(node.right, value);
    }

    return node;
  }

  // ============================================
  // 6. DELETE ITEM - Remove a node
  // ============================================
  deleteItem(value) {
    this.root = this._deleteHelper(this.root, value);
  }

  _deleteHelper(node, value) {
    // Base case: value not found
    if (node === null) return null;

    // Find the node to delete
    if (value < node.data) {
      node.left = this._deleteHelper(node.left, value);
    } else if (value > node.data) {
      node.right = this._deleteHelper(node.right, value);
    } else {
      // Found the node to delete!

      // Case 1: No children (leaf node)
      if (node.left === null && node.right === null) {
        return null;
      }

      // Case 2: One child
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      // Case 3: Two children
      // Find the minimum value in the right subtree
      const minRight = this._findMin(node.right);
      node.data = minRight.data;
      node.right = this._deleteHelper(node.right, minRight.data);
    }

    return node;
  }

  _findMin(node) {
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }

  // ============================================
  // 7. LEVEL ORDER TRAVERSAL (Breadth-First)
  // ============================================
  levelOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }

    if (this.root === null) return;

    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift(); // Dequeue
      callback(node.data);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // ============================================
  // 8. IN-ORDER TRAVERSAL (Left → Root → Right)
  // ============================================
  inOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }
    this._inOrderHelper(this.root, callback);
  }

  _inOrderHelper(node, callback) {
    if (node === null) return;

    this._inOrderHelper(node.left, callback);
    callback(node.data);
    this._inOrderHelper(node.right, callback);
  }

  // ============================================
  // 9. PRE-ORDER TRAVERSAL (Root → Left → Right)
  // ============================================
  preOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }
    this._preOrderHelper(this.root, callback);
  }

  _preOrderHelper(node, callback) {
    if (node === null) return;

    callback(node.data);
    this._preOrderHelper(node.left, callback);
    this._preOrderHelper(node.right, callback);
  }

  // ============================================
  // 10. POST-ORDER TRAVERSAL (Left → Right → Root)
  // ============================================
  postOrderForEach(callback) {
    if (!callback) {
      throw new Error('Callback is required');
    }
    this._postOrderHelper(this.root, callback);
  }

  _postOrderHelper(node, callback) {
    if (node === null) return;

    this._postOrderHelper(node.left, callback);
    this._postOrderHelper(node.right, callback);
    callback(node.data);
  }

  // ============================================
  // 11. HEIGHT - Get height of a node
  // ============================================
  height(value) {
    const node = this._findNode(this.root, value);
    if (!node) return undefined;
    return this._calculateHeight(node);
  }

  _findNode(node, value) {
    if (node === null) return null;
    if (node.data === value) return node;

    if (value < node.data) {
      return this._findNode(node.left, value);
    } else {
      return this._findNode(node.right, value);
    }
  }

  _calculateHeight(node) {
    if (node === null) return -1;

    const leftHeight = this._calculateHeight(node.left);
    const rightHeight = this._calculateHeight(node.right);

    return Math.max(leftHeight, rightHeight) + 1;
  }

  // ============================================
  // 12. DEPTH - Get depth of a node
  // ============================================
  depth(value) {
    return this._calculateDepth(this.root, value, 0);
  }

  _calculateDepth(node, value, currentDepth) {
    if (node === null) return undefined;
    if (node.data === value) return currentDepth;

    if (value < node.data) {
      return this._calculateDepth(node.left, value, currentDepth + 1);
    } else {
      return this._calculateDepth(node.right, value, currentDepth + 1);
    }
  }

  // ============================================
  // 13. IS BALANCED - Check if tree is balanced
  // ============================================
  isBalanced() {
    return this._checkBalance(this.root) !== -1;
  }

  _checkBalance(node) {
    if (node === null) return 0;

    const leftHeight = this._checkBalance(node.left);
    if (leftHeight === -1) return -1;

    const rightHeight = this._checkBalance(node.right);
    if (rightHeight === -1) return -1;

    if (Math.abs(leftHeight - rightHeight) > 1) {
      return -1;
    }

    return Math.max(leftHeight, rightHeight) + 1;
  }

  // ============================================
  // 14. REBALANCE - Rebalance the tree
  // ============================================
  rebalance() {
    const values = [];
    this.inOrderForEach(value => values.push(value));
    this.root = this.buildTree(values);
  }
}

// ============================================
// PRETTY PRINT - Visualize the tree
// ============================================
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

// ============================================
// HELPER FUNCTION - Generate random array
// ============================================
function generateRandomArray(size, max) {
  const array = [];
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * max));
  }
  return array;
}
```

---

## 8. How to Run


```bash
node binary_search_tree.js
```


