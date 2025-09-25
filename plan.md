# RoamStudio Modularization Plan

## Overview
Refactor the monolithic `index.ts` (3,466 lines) into a modular architecture while maintaining 100% backward compatibility and identical build output.

## Goals
1. **Maintainability**: Break down monolithic structure into logical components
2. **Extensibility**: Make adding new themes trivial (drop in folder + config)
3. **Developer Experience**: Optimize for LLM development with focused, smaller files
4. **Zero Regression**: Maintain exact same functionality and build output

## Current State Analysis
- **index.ts**: 3,466 lines containing everything
- **Hard-coded themes**: Only 3 themes in settings dropdown despite 6 available
- **Repetitive switch statements**: 6+ theme-specific switch blocks
- **Embedded CSS**: All CSS as string literals (~15MB build size)
- **Manual theme integration**: Requires code changes in 8+ places per theme

## Target Architecture

```
src/
├── index.ts (main entry ~200 lines)
├── core/
│   ├── settings-manager.ts (settings state & persistence)
│   ├── css-manager.ts (CSS loading & injection)
│   ├── ui-manager.ts (settings panel generation)
│   └── module-manager.ts (feature modules)
├── themes/
│   ├── theme-registry.ts (auto-discovery & registration)
│   ├── base-theme.ts (shared theme functionality)
│   ├── theme-config.interface.ts (TypeScript definitions)
│   └── themes/
│       ├── craft/ (config.ts + css/)
│       ├── quattro/ (config.ts + css/)
│       ├── things/ (config.ts + css/)
│       ├── apple/ (config.ts + css/)
│       ├── bear/ (config.ts + css/)
│       └── lesswrong/ (config.ts + css/)
└── modules/
    ├── font-manager.ts (font-related functions)
    ├── link-manager.ts (link styling functions)
    ├── spacing-manager.ts (spacing functions)
    └── appearance-manager.ts (theme/appearance switching)
```

## Phase 1: Foundation Setup - COMPLETED
**Goal**: Create interfaces and base infrastructure without breaking existing code

### Tasks:
1. **Create TypeScript interfaces**
   - `src/themes/theme-config.interface.ts`
   - Define complete theme configuration structure
   - Include CSS file paths, styling rules, defaults

2. **Create base theme class**
   - `src/themes/base-theme.ts`
   - Abstract theme functionality
   - CSS loading logic
   - Configuration validation

3. **Setup theme registry**
   - `src/themes/theme-registry.ts`
   - Auto-discovery mechanism
   - Theme registration system
   - Backward compatibility layer

### Validation:
- Build succeeds with identical output
- All existing functionality works
- No runtime errors

## Phase 2: Extract Core Managers
**Goal**: Move settings, CSS, and UI management to separate modules

### Tasks:
1. **Extract Settings Manager**
   - `src/core/settings-manager.ts`
   - Move settings object and persistence logic
   - Create settings API for other modules

2. **Extract CSS Manager**
   - `src/core/css-manager.ts`
   - CSS injection and management
   - Theme switching logic
   - Style element lifecycle

3. **Extract UI Manager**
   - `src/core/ui-manager.ts`
   - Settings panel configuration
   - Dynamic UI generation from theme registry

4. **Update index.ts imports**
   - Import and initialize managers
   - Maintain existing function exports
   - Preserve API compatibility

### Validation:
- Build size remains identical
- Settings panel works exactly the same
- Theme switching functions correctly

## Phase 3: Extract Feature Modules
**Goal**: Break down change functions into focused modules

### Tasks:
1. **Font Manager**
   - `src/modules/font-manager.ts`
   - `changeFontFamily()`, `changeCodeFontFamily()`, etc.
   - Font size and spacing functions

2. **Link Manager**
   - `src/modules/link-manager.ts`
   - `changePageLink()`, `changeExternalLink()`, etc.
   - All link-related styling functions

3. **Appearance Manager**
   - `src/modules/appearance-manager.ts`
   - `changeTheme()`, `setToggleIcon()`, etc.
   - Theme and appearance switching logic

4. **Update function calls**
   - Maintain same function signatures
   - Update `changeSettings()` to use new modules
   - Preserve exact behavior

### Validation:
- All styling changes work identically
- Settings changes trigger correct updates
- No visual differences in UI

## Phase 4: Convert Existing Themes
**Goal**: Convert hardcoded themes to new configuration system

### Tasks:
1. **Create theme configurations**
   - Extract switch statement values to config objects
   - Create `config.ts` for each existing theme
   - Move CSS files to theme folders

2. **Update theme loading**
   - Replace switch statements with config lookups
   - Use theme registry for dynamic loading
   - Maintain exact same styling output

3. **Validate theme parity**
   - Each theme produces identical CSS
   - All theme-specific behaviors preserved
   - Settings integration works correctly

### Validation:
- All 6 themes appear in dropdown
- Each theme applies identical styling as before
- Theme switching works seamlessly

## Phase 5: Dynamic Theme System
**Goal**: Enable drop-in theme creation and auto-discovery

### Tasks:
1. **Complete theme auto-discovery**
   - Scan theme folders at build time
   - Generate theme registry automatically
   - Populate settings dropdown dynamically

2. **Theme validation system**
   - Validate theme configs at startup
   - Error handling for malformed themes
   - Fallback to default theme if needed

3. **Create theme template**
   - Documentation for theme creation
   - Template folder structure
   - Example theme configuration

### Validation:
- Adding new theme only requires folder + config
- Auto-discovery populates UI correctly
- Invalid themes don't break system

## Implementation Guidelines

### Build Compatibility
- **Webpack config unchanged**: Keep existing entry point and externals
- **CSS embedding preserved**: All CSS still embedded as strings
- **Output identical**: Same file size, same functionality
- **Module loading**: Use webpack imports, not runtime discovery

### Code Standards
- **No runtime filesystem access**: Everything resolved at build time
- **TypeScript strict mode**: Full type safety
- **Preserve existing APIs**: All current function signatures maintained
- **Error handling**: Graceful degradation if theme loading fails

### Testing Strategy
- **Visual regression**: Each theme must look identical
- **Functional testing**: All settings must behave exactly the same
- **Build verification**: Output bundle size and content verification
- **Integration testing**: Settings panel and theme switching

### Migration Safety
- **Incremental rollout**: Each phase can be deployed independently
- **Backward compatibility**: Existing users see no changes
- **Rollback capability**: Each phase can be reverted if needed
- **Validation gates**: Must pass all tests before proceeding

## Benefits After Completion

### For Users
- All 6 themes available in settings dropdown
- Identical functionality and performance
- Same familiar interface

### For Developers
- **8x smaller main file**: index.ts goes from 3,466 → ~200 lines
- **Easy theme creation**: Drop folder + config.ts
- **LLM-friendly**: Focused, single-purpose files
- **Type safety**: Full TypeScript interfaces
- **Maintainable**: Clear separation of concerns

### For Theme Creators
- **Template system**: Copy template, customize CSS
- **Auto-discovery**: No code changes required
- **Validation**: Built-in config validation
- **Portable**: Themes become sharable packages

## Next Steps
1. Review and approve plan
2. Start with Phase 1: Foundation Setup
3. Validate each phase before proceeding
4. Test thoroughly at each milestone

---
*This plan ensures zero breaking changes while achieving complete modularization.*