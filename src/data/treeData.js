export const treeAlgorithms = {
  inorder: {
    name: 'Inorder Traversal (Left → Root → Right)',
    description: 'Inorder Traversal visits nodes in the order: Left subtree first, then the Root node, then the Right subtree. This traversal is extremely important for Binary Search Trees (BST) because it visits all nodes in ascending sorted order. It is used to get sorted output from a BST, validate if a tree is a valid BST, and in expression trees to get infix notation.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(h) — h is height of tree',
    stable: true,
    pseudocode: `Inorder(node):
  if node is NULL:
    return

  Inorder(node.left)    // Step 1: Visit left subtree
  print(node.data)      // Step 2: Visit root
  Inorder(node.right)   // Step 3: Visit right subtree

// For BST with values [4,2,6,1,3,5,7]:
// Inorder output: 1 2 3 4 5 6 7 (sorted!)`,
    code: {
      cpp: `struct Node {
  int data;
  Node *left, *right;
};

void inorder(Node* root) {
  if (root == NULL) return;
  inorder(root->left);          // visit left
  cout << root->data << " ";    // visit root
  inorder(root->right);         // visit right
}`,
      java: `class Node {
  int data;
  Node left, right;
}

void inorder(Node root) {
  if (root == null) return;
  inorder(root.left);                    // visit left
  System.out.print(root.data + " ");     // visit root
  inorder(root.right);                   // visit right
}`,
      python: `class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

def inorder(root):
    if root is None:
        return
    inorder(root.left)          # visit left
    print(root.data, end=' ')   # visit root
    inorder(root.right)         # visit right`,
      javascript: `function inorder(root) {
  if (root === null) return;
  inorder(root.left);           // visit left
  console.log(root.data);       // visit root
  inorder(root.right);          // visit right
}`,
    },
  },

  preorder: {
    name: 'Preorder Traversal (Root → Left → Right)',
    description: 'Preorder Traversal visits nodes in the order: Root node first, then the Left subtree, then the Right subtree. The root is always the first node visited. This traversal is used to create a copy of the tree, serialize/deserialize a tree structure, and generate prefix expressions from expression trees. It is also used in file system traversal where you want to process a directory before its contents.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(h) — h is height of tree',
    stable: true,
    pseudocode: `Preorder(node):
  if node is NULL:
    return

  print(node.data)       // Step 1: Visit root FIRST
  Preorder(node.left)    // Step 2: Visit left subtree
  Preorder(node.right)   // Step 3: Visit right subtree

// For tree with root=1, left=2, right=3:
// Preorder output: 1 2 4 5 3 6 7`,
    code: {
      cpp: `void preorder(Node* root) {
  if (root == NULL) return;
  cout << root->data << " ";    // visit root FIRST
  preorder(root->left);         // then left
  preorder(root->right);        // then right
}`,
      java: `void preorder(Node root) {
  if (root == null) return;
  System.out.print(root.data + " ");  // visit root FIRST
  preorder(root.left);                // then left
  preorder(root.right);               // then right
}`,
      python: `def preorder(root):
    if root is None:
        return
    print(root.data, end=' ')   # visit root FIRST
    preorder(root.left)         # then left
    preorder(root.right)        # then right`,
      javascript: `function preorder(root) {
  if (root === null) return;
  console.log(root.data);       // visit root FIRST
  preorder(root.left);          // then left
  preorder(root.right);         // then right
}`,
    },
  },

  postorder: {
    name: 'Postorder Traversal (Left → Right → Root)',
    description: 'Postorder Traversal visits nodes in the order: Left subtree first, then the Right subtree, then the Root node last. The root is always the last node visited. This traversal is used to delete a tree (children must be deleted before parent), evaluate expression trees (operands before operator), calculate directory sizes (files before folder), and in garbage collection algorithms.',
    timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' },
    spaceComplexity: 'O(h) — h is height of tree',
    stable: true,
    pseudocode: `Postorder(node):
  if node is NULL:
    return

  Postorder(node.left)    // Step 1: Visit left subtree
  Postorder(node.right)   // Step 2: Visit right subtree
  print(node.data)        // Step 3: Visit root LAST

// For tree with root=1, left=2, right=3:
// Postorder output: 4 5 2 6 7 3 1`,
    code: {
      cpp: `void postorder(Node* root) {
  if (root == NULL) return;
  postorder(root->left);        // visit left first
  postorder(root->right);       // then right
  cout << root->data << " ";    // visit root LAST
}`,
      java: `void postorder(Node root) {
  if (root == null) return;
  postorder(root.left);                  // visit left first
  postorder(root.right);                 // then right
  System.out.print(root.data + " ");     // visit root LAST
}`,
      python: `def postorder(root):
    if root is None:
        return
    postorder(root.left)        # visit left first
    postorder(root.right)       # then right
    print(root.data, end=' ')   # visit root LAST`,
      javascript: `function postorder(root) {
  if (root === null) return;
  postorder(root.left);         // visit left first
  postorder(root.right);        // then right
  console.log(root.data);       // visit root LAST
}`,
    },
  },
};
