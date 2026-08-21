// Default binary tree structure
export const DEFAULT_TREE = {
  val: 1,
  x: 300, y: 50,
  left: {
    val: 2, x: 160, y: 150,
    left: { val: 4, x: 80, y: 260, left: null, right: null },
    right: { val: 5, x: 240, y: 260, left: null, right: null },
  },
  right: {
    val: 3, x: 440, y: 150,
    left: { val: 6, x: 360, y: 260, left: null, right: null },
    right: { val: 7, x: 520, y: 260, left: null, right: null },
  },
};

function getAllNodes(node, nodes = []) {
  if (!node) return nodes;
  nodes.push(node);
  getAllNodes(node.left, nodes);
  getAllNodes(node.right, nodes);
  return nodes;
}

function getAllEdges(node, edges = []) {
  if (!node) return edges;
  if (node.left) { edges.push([node, node.left]); getAllEdges(node.left, edges); }
  if (node.right) { edges.push([node, node.right]); getAllEdges(node.right, edges); }
  return edges;
}

export const TREE_NODES = getAllNodes(DEFAULT_TREE);
export const TREE_EDGES = getAllEdges(DEFAULT_TREE);

export function getInorderSteps(root) {
  const steps = [];
  function inorder(node) {
    if (!node) return;
    inorder(node.left);
    steps.push({ current: node.val, visited: steps.map(s => s.current) });
    inorder(node.right);
  }
  inorder(root);
  steps.push({ current: null, done: true, visited: steps.map(s => s.current) });
  return steps;
}

export function getPreorderSteps(root) {
  const steps = [];
  function preorder(node) {
    if (!node) return;
    steps.push({ current: node.val, visited: steps.map(s => s.current) });
    preorder(node.left);
    preorder(node.right);
  }
  preorder(root);
  steps.push({ current: null, done: true, visited: steps.map(s => s.current) });
  return steps;
}

export function getPostorderSteps(root) {
  const steps = [];
  function postorder(node) {
    if (!node) return;
    postorder(node.left);
    postorder(node.right);
    steps.push({ current: node.val, visited: steps.map(s => s.current) });
  }
  postorder(root);
  steps.push({ current: null, done: true, visited: steps.map(s => s.current) });
  return steps;
}
