<script lang="ts">
  let code: string;
  let language: string;
  let highlightThemes = [
    { name: 'Default', value: 'default' },
    { name: 'Dracula', value: 'dracula' },
    { name: 'GitHub', value: 'github' },
    { name: 'Monokai', value: 'monokai' },
    { name: 'Solarized Dark', value: 'solarized-dark' },
    { name: 'Solarized Light', value: 'solarized-light' },
  ];
  let selectedTheme = 'default';

  // 从 localStorage 加载用户选择的主题
  onMount(() => {
    const savedTheme = localStorage.getItem('codeBlockTheme');
    if (savedTheme) {
      selectedTheme = savedTheme;
    }
  });

  // 保存用户选择的主题到 localStorage
  const handleThemeChange = (e: Event) => {
    const target = e.target as HTMLSelectElement;
    selectedTheme = target.value;
    localStorage.setItem('codeBlockTheme', selectedTheme);
  };

  // 复制代码到剪贴板
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      // 显示复制成功的 toast
      const toast = document.createElement('div');
      toast.textContent = '复制成功';
      toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 transition-opacity duration-300';
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };
</script>

<div class="relative group">
  <div class="absolute top-2 right-2 flex items-center gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
    <select
      value={selectedTheme}
      on:change={handleThemeChange}
      class="text-xs bg-gray-800 text-white rounded px-2 py-1 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {#each highlightThemes as theme}
        <option value={theme.value}>{theme.name}</option>
      {/each}
    </select>
    <button
      on:click={copyCode}
      class="text-xs bg-gray-800 text-white rounded px-2 py-1 border border-gray-700 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      title="复制代码"
    >
      复制
    </button>
  </div>
  <pre class={`${selectedTheme}`}><code class={`language-${language}`}>{code}</code></pre>
</div>