import presets from '@theme/nodia-presets.json';

export function GET() {
  const styles = presets.map(({ id, light, dark }) => {
    const darkColors: Record<string, string> = dark;
    const colors = Object.entries(light).map(
      ([token, color]) => `  --theme-${token}: light-dark(${color}, ${darkColors[token]});`,
    );
    const activeTheme = id === 'nodia' ? ':root' : `:root[data-portfolio-palette="${id}"]`;

    return `${activeTheme}, [data-palette="${id}"] {\n${colors.join('\n')}\n}`;
  });

  return new Response(styles.join('\n'), {
    headers: { 'Content-Type': 'text/css; charset=utf-8' },
  });
}
