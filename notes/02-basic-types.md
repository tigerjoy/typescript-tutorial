# Types in TypeScript

- [Types in TypeScript](#types-in-typescript)
  - [Overview](#overview)
  - [Definition of Type](#definition-of-type)
  - [More on Types](#more-on-types)
  - [Categories of Types](#categories-of-types)
  - [Why do we care about types at all?](#why-do-we-care-about-types-at-all)
  - [Type Annotations and Type Interface](#type-annotations-and-type-interface)
  - [Type Annotations](#type-annotations)
    - [When to use?](#when-to-use)
  - [Type Inference](#type-inference)
    - [Details](#details)
    - [When to use?](#when-to-use-1)

## Overview

1. We will be following this path
2. Path:
   1. Plain Definition + Overview
   2. Why do we care?
   3. Examples
   4. When to use this?

## Definition of Type

1. A type is an easy way to refer to the different properties + functions that a value has.
2. Example:
   1. `"red"`
      1. It is a string
      2. It is a value that has all the properties + methods that we assume that a string has
3. Properties + Methods a 'string' has in JavaScript
   1. `charAt()`
   2. `concat()`
   3. `includes()`
   4. `indexOf()`
   5. `lastIndexOf()`
   6. etc.
4. They are labels to discuss the different properties + methods that a value / variable has.

## More on Types

1. Basic Types:
   1. `string` - Ex. 'hi there', "", 'Today is Monday'
   2. `number` - Ex. .00025, -20, 4000000 (float + integer)
   3. `boolean` - Ex. true, false
2. Composite Types:
   1. `Date` - Ex. new Date()
   2. `Todo` - Ex. { id: 1, title: 'title', completed: false }

## Categories of Types

1. Primitive Types
   1. number
   2. boolean
   3. void
   4. undefined
   5. string
   6. synbol
   7. null
2. Object Types 
   1. functions
   2. arrays
   3. classes
   4. objects

We can sometime trick TypeScript to belive that one type is another type. (NOT CLEAR!)

## Why do we care about types at all?

1. Types are used by the TypeScript Compiler to analyze our code for errors
2. Types allow other engineers to understand what values are flowing around our codebase.
3. Refer to the file [Types](../features/types.ts)

## Type Annotations and Type Interface

1. This applies slightly differently to
   1. Variables
   2. Functions
   3. Objects
2. For each of these we will go through,
   1. Plain Definition + Overview
   2. Examples
   3. Why do we care?
   4. When to use this?

## Type Annotations

1. Code we add to tell Typescript what type of values a variable will refer to
2. We developers tell Typescript the type
3. For examples, head to [variables.ts](../features/annotations/variables.ts)

### When to use?

1. When we declare a variable on one line and initialize it on the other.

## Type Inference

1. Typescript tries to figure out what type of value a variable refers to.
2. Typescript guesses the type

### Details

1. If the declaration and initialization are on the same line, Typescript will figure out the type of the varaible for us.
2. `const color = 'red';` where,
   1. `const color` is the Variable declaration
   2. `'red';` is the Variable initialization
3. Variable Declaration --> Telling JS which container we intend to use;
4. Variable Initialization --> The first value we keep inside the container;
5. `let apples; apples = 5;`
   1. apples is inferred as type `any` which is bad
6. When the declaration and initialization are separate, we need the type annotation.

### When to use?

1. Always.
2. When declaration + initialization is on the same line, we rely upon Type Inference.