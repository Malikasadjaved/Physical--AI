# Data Model: Enhanced Chat Features

**Feature**: 001-chatbot-design
**Date**: 2025-12-11
**Status**: Draft

## Overview

This document defines the data structures needed for the enhanced chat interface with modern design elements including typing indicators, timestamps, and improved message presentation.

## Entities

### Chat Message

Represents a single message in the conversation with enhanced properties for the new design.

**Fields**:
- `id`: string - Unique identifier for the message
- `content`: string - The actual message text content
- `senderType`: enum('user'|'bot') - Identifies whether message is from user or bot
- `timestamp`: Date - Creation time of the message
- `relativeTime`: string - Human-readable relative time (e.g., "2 min ago", "yesterday")
- `status`: enum('sent'|'delivered'|'read'|'failed') - Message delivery status (for future enhancement)
- `styleType`: enum('primary'|'secondary'|'system') - Styling category for UI presentation

**Relationships**:
- Belongs to a `Conversation`
- May reference attachments or media (future enhancement)

### Conversation

Represents a chat session with metadata for the enhanced interface.

**Fields**:
- `id`: string - Unique identifier for the conversation
- `participants`: array - List of participant identifiers
- `createdAt`: Date - When the conversation started
- `updatedAt`: Date - Last activity timestamp
- `isActive`: boolean - Whether the conversation is currently active
- `isTyping`: boolean - Indicates if bot is currently typing a response

### UI State

Stores the state of the chat interface components.

**Fields**:
- `showTimestamps`: boolean - Whether timestamps are visible
- `isExpanded`: boolean - Whether chat widget is expanded
- `inputValue`: string - Current value of the message input field
- `isLoading`: boolean - Whether the interface is in a loading state
- `showTypingIndicator`: boolean - Whether typing indicator should be displayed
- `typingSenderId`: string|null - ID of the sender currently typing (if any)

## State Transitions

### Message Status Transitions
```
'sent' -> 'delivered' -> 'read'
'sent' -> 'failed' (on error)
```

### Conversation State Transitions
```
'inactive' -> 'active' (when user opens chat)
'active' -> 'inactive' (when user closes chat)
'active' -> 'waiting_for_response' (after user sends message)
'waiting_for_response' -> 'active' (when bot responds)
'waiting_for_response' -> 'error' (when request fails)
```

## Validation Rules

### Chat Message
- `content` must be 1-2000 characters
- `senderType` must be one of allowed values
- `timestamp` must be within reasonable range (not in future by more than 5 minutes)
- `relativeTime` is computed property based on timestamp

### Conversation
- `participants` must contain at least 1 participant
- `createdAt` must be before `updatedAt`
- `isActive` must be boolean value

### UI State
- `inputValue` must be 0-2000 characters
- `showTypingIndicator` and `typingSenderId` must be consistent
- `isLoading` should not persist for more than 30 seconds without timeout handling

## API Contracts

### Message Display Contract
```
GET /api/messages/{conversationId}
Response: ChatMessage[]
```

### Send Message Contract
```
POST /api/messages
Request: { conversationId: string, content: string }
Response: ChatMessage
```

### Typing Indicator Contract
```
GET /api/conversations/{conversationId}/typing-status
Response: { isTyping: boolean, senderId?: string }
```

## Future Enhancements

### Message Attachments
- `attachments`: array of attachment objects with type, URL, and metadata
- `previewContent`: string - Preview for attached content

### Message Reactions
- `reactions`: map of reaction emojis to arrays of user IDs
- `hasReactions`: boolean - Whether message has any reactions

### Message Threads
- `threadId`: string - ID of parent message if this is a reply
- `isThreadRoot`: boolean - Whether this message starts a thread