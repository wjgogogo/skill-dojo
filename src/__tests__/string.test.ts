import {
  capitalize,
  toCamelCase,
  toKebabCase,
  truncate,
  stripHtml,
  escapeHtml,
} from '../utils/string';

describe('String Utils', () => {
  describe('capitalize', () => {
    it('应该将首字母大写', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('应该处理空字符串', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('toCamelCase', () => {
    it('应该转换为驼峰命名', () => {
      expect(toCamelCase('hello world')).toBe('helloWorld');
      expect(toCamelCase('foo-bar-baz')).toBe('fooBarBaz');
      expect(toCamelCase('foo_bar_baz')).toBe('fooBarBaz');
    });
  });

  describe('toKebabCase', () => {
    it('应该转换为短横线命名', () => {
      expect(toKebabCase('helloWorld')).toBe('hello-world');
      expect(toKebabCase('fooBarBaz')).toBe('foo-bar-baz');
      expect(toKebabCase('foo_bar_baz')).toBe('foo-bar-baz');
    });
  });

  describe('truncate', () => {
    it('应该截断长字符串', () => {
      expect(truncate('Hello World', 8)).toBe('Hello...');
      expect(truncate('Hello World', 5)).toBe('He...');
    });

    it('应该不截断短字符串', () => {
      expect(truncate('Hello', 10)).toBe('Hello');
    });

    it('应该支持自定义后缀', () => {
      expect(truncate('Hello World', 8, '---')).toBe('Hello---');
    });
  });

  describe('stripHtml', () => {
    it('应该移除 HTML 标签', () => {
      expect(stripHtml('<p>Hello</p>')).toBe('Hello');
      expect(stripHtml('<div><span>World</span></div>')).toBe('World');
    });

    it('应该处理没有标签的字符串', () => {
      expect(stripHtml('Hello World')).toBe('Hello World');
    });
  });

  describe('escapeHtml', () => {
    it('应该转义 HTML 特殊字符', () => {
      expect(escapeHtml('<script>alert("xss")</script>')).toBe(
        '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
      );
      expect(escapeHtml("It's a test & demo")).toBe(
        'It&#39;s a test &amp; demo'
      );
    });

    it('应该处理没有特殊字符的字符串', () => {
      expect(escapeHtml('Hello World')).toBe('Hello World');
    });
  });
});
