import { visit } from 'unist-util-visit';

export default function rehypeCodeBlockEnhancer() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      // 检查节点是否已经被处理过
      if (node.data?._enhanced) {
        return;
      }
      // 检查是否是代码块
      if (node.tagName === 'pre' && node.children[0]?.tagName === 'code') {
        const codeNode = node.children[0];
        const language = codeNode.properties.className?.[0]?.replace('language-', '') || 'text';
        const codeContent = codeNode.children[0]?.value || '';

        // 创建增强的代码块结构
        const enhancedNode = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['relative', 'group'],
          },
          children: [
            // 顶部工具栏
            {
              type: 'element',
              tagName: 'div',
              properties: {
                className: [
                  'absolute',
                  'top-2',
                  'right-2',
                  'flex',
                  'items-center',
                  'gap-2',
                  'z-10',
                  'opacity-0',
                  'group-hover:opacity-100',
                  'transition-opacity',
                ],
              },
              children: [
                // 主题选择下拉框
                {
                  type: 'element',
                  tagName: 'select',
                  properties: {
                    className: [
                      'text-xs',
                      'bg-gray-800',
                      'text-white',
                      'rounded',
                      'px-2',
                      'py-1',
                      'border',
                      'border-gray-700',
                      'focus:outline-none',
                      'focus:ring-2',
                      'focus:ring-blue-500',
                    ],
                    onchange: `
                      const theme = this.value;
                      this.closest('.relative').querySelector('pre').className = theme;
                      localStorage.setItem('codeBlockTheme', theme);
                    `,
                  },
                  children: [
                    { type: 'text', value: 'Default' },
                    { type: 'element', tagName: 'option', properties: { value: 'default' }, children: [{ type: 'text', value: 'Default' }] },
                    { type: 'element', tagName: 'option', properties: { value: 'dracula' }, children: [{ type: 'text', value: 'Dracula' }] },
                    { type: 'element', tagName: 'option', properties: { value: 'github' }, children: [{ type: 'text', value: 'GitHub' }] },
                    { type: 'element', tagName: 'option', properties: { value: 'monokai' }, children: [{ type: 'text', value: 'Monokai' }] },
                    { type: 'element', tagName: 'option', properties: { value: 'solarized-dark' }, children: [{ type: 'text', value: 'Solarized Dark' }] },
                    { type: 'element', tagName: 'option', properties: { value: 'solarized-light' }, children: [{ type: 'text', value: 'Solarized Light' }] },
                  ],
                },
                // 复制按钮
                {
                  type: 'element',
                  tagName: 'button',
                  properties: {
                    className: [
                      'text-xs',
                      'bg-gray-800',
                      'text-white',
                      'rounded',
                      'px-2',
                      'py-1',
                      'border',
                      'border-gray-700',
                      'hover:bg-gray-700',
                      'focus:outline-none',
                      'focus:ring-2',
                      'focus:ring-blue-500',
                    ],
                    onclick: `
                      const code = this.closest('.relative').querySelector('code').textContent;
                      navigator.clipboard.writeText(code).then(() => {
                        // 显示复制成功的 toast
                        const toast = document.createElement('div');
                        toast.textContent = '复制成功';
                        toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 transition-opacity duration-300';
                        document.body.appendChild(toast);
                        setTimeout(() => {
                          toast.remove();
                        }, 2000);
                      }).catch(err => {
                        console.error('复制失败:', err);
                      });
                    `,
                  },
                  children: [{ type: 'text', value: '复制' }],
                },
              ],
            },
            // 原始代码块
            node,
          ],
        };

        // 替换原始节点
        Object.assign(node, enhancedNode);
        // 标记节点为已处理，避免无限递归
        node.data = node.data || {};
        node.data._enhanced = true;
      }
    });
  };
}