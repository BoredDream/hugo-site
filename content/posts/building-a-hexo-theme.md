---
title: Building a Hexo Theme
date: 2026-04-20T10:00:00+08:00
tags:
  - hexo
  - theme
  - frontend
categories:
  - tech
---

In this post, I will walk through the process of building a minimal Hexo theme from scratch.

## Getting Started

Hexo is a fast, simple and powerful blog framework. To create a custom theme, you need to understand the basic directory structure.

## Directory Structure

A Hexo theme typically contains the following directories:

- `layout/` - Template files
- `source/` - Static assets
- `scripts/` - Helper functions

## Styling with CSS

I prefer using native CSS with CSS Variables for theming. This keeps the bundle size small and avoids dependency bloat.

### Dark Mode Support

Using `data-theme` attributes and CSS Variables makes switching between light and dark modes straightforward.

## Responsive Design

Mobile-first approach with a single-column layout ensures readability across all devices.

## Conclusion

Building a custom theme is a great way to learn Hexo internals and create a unique reading experience.
