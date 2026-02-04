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

// ============================================
// DRIVER SCRIPT - Test everything!
// ============================================
console.log('='.repeat(60));
console.log('BINARY SEARCH TREE - DRIVER SCRIPT');
console.log('='.repeat(60));

// 1. Create a binary search tree from random numbers < 100
console.log('\n1. Creating a BST from random numbers < 100...');
const randomArray = generateRandomArray(15, 100);
console.log('Random array:', randomArray);
const tree = new Tree(randomArray);
console.log('\nTree structure:');
prettyPrint(tree.root);

// 2. Confirm the tree is balanced
console.log('\n2. Is the tree balanced?', tree.isBalanced());

// 3. Print all elements in different orders
console.log('\n3. Printing elements in different traversal orders:');

console.log('\nLevel Order:');
const levelOrder = [];
tree.levelOrderForEach(value => levelOrder.push(value));
console.log(levelOrder.join(', '));

console.log('\nPre Order:');
const preOrder = [];
tree.preOrderForEach(value => preOrder.push(value));
console.log(preOrder.join(', '));

console.log('\nPost Order:');
const postOrder = [];
tree.postOrderForEach(value => postOrder.push(value));
console.log(postOrder.join(', '));

console.log('\nIn Order:');
const inOrder = [];
tree.inOrderForEach(value => inOrder.push(value));
console.log(inOrder.join(', '));

// 4. Unbalance the tree by adding numbers > 100
console.log('\n4. Unbalancing the tree by adding numbers > 100...');
const largeNumbers = [150, 200, 250, 300, 350];
console.log('Adding:', largeNumbers.join(', '));
largeNumbers.forEach(num => tree.insert(num));
console.log('\nUnbalanced tree structure:');
prettyPrint(tree.root);

// 5. Confirm the tree is unbalanced
console.log('\n5. Is the tree balanced?', tree.isBalanced());

// 6. Rebalance the tree
console.log('\n6. Rebalancing the tree...');
tree.rebalance();
console.log('\nRebalanced tree structure:');
prettyPrint(tree.root);

// 7. Confirm the tree is balanced again
console.log('\n7. Is the tree balanced now?', tree.isBalanced());

// 8. Print all elements again after rebalancing
console.log('\n8. Printing elements after rebalancing:');

console.log('\nLevel Order:');
const levelOrder2 = [];
tree.levelOrderForEach(value => levelOrder2.push(value));
console.log(levelOrder2.join(', '));

console.log('\nPre Order:');
const preOrder2 = [];
tree.preOrderForEach(value => preOrder2.push(value));
console.log(preOrder2.join(', '));

console.log('\nPost Order:');
const postOrder2 = [];
tree.postOrderForEach(value => postOrder2.push(value));
console.log(postOrder2.join(', '));

console.log('\nIn Order:');
const inOrder2 = [];
tree.inOrderForEach(value => inOrder2.push(value));
console.log(inOrder2.join(', '));

// ============================================
// ADDITIONAL TESTS
// ============================================
console.log('\n' + '='.repeat(60));
console.log('ADDITIONAL TESTS');
console.log('='.repeat(60));

// Test includes
console.log('\n--- Testing includes() ---');
console.log('Does tree include 50?', tree.includes(50));
console.log('Does tree include 999?', tree.includes(999));

// Test height and depth
console.log('\n--- Testing height() and depth() ---');
const testValue = inOrder2[0];
console.log(`Height of node ${testValue}:`, tree.height(testValue));
console.log(`Depth of node ${testValue}:`, tree.depth(testValue));
console.log(`Height of root (${tree.root.data}):`, tree.height(tree.root.data));
console.log(`Depth of root (${tree.root.data}):`, tree.depth(tree.root.data));

// Test delete
console.log('\n--- Testing deleteItem() ---');
const valueToDelete = inOrder2[Math.floor(inOrder2.length / 2)];
console.log(`Deleting ${valueToDelete}...`);
tree.deleteItem(valueToDelete);
console.log('Tree after deletion:');
prettyPrint(tree.root);
console.log('Does tree still include', valueToDelete + '?', tree.includes(valueToDelete));

console.log('\n' + '='.repeat(60));
console.log('ALL TESTS COMPLETED!');
console.log('='.repeat(60));
