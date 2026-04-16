package com.laptopstore.controller;

import com.laptopstore.dto.TaskDTO;
import com.laptopstore.dto.TaskRequest;
import com.laptopstore.security.UserPrincipal;
import com.laptopstore.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/tasks")
@Validated
@Tag(name = "Tasks", description = "Task Management APIs")
@SecurityRequirement(name = "Bearer Authentication")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @GetMapping
    @Operation(summary = "Get all tasks", description = "Retrieves all tasks for the authenticated user")
    public ResponseEntity<List<TaskDTO>> getAllTasks(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("Fetching tasks for user ID: {}", userPrincipal.getId());
        return ResponseEntity.ok(taskService.getAllTasksForUser(userPrincipal.getId()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a task by ID", description = "Retrieves a specific task belonging to the user")
    public ResponseEntity<TaskDTO> getTaskById(
            @PathVariable Long id, 
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        return ResponseEntity.ok(taskService.getTaskById(id, userPrincipal.getId()));
    }

    @PostMapping
    @Operation(summary = "Create to task", description = "Create a new task")
    public ResponseEntity<TaskDTO> createTask(
            @Valid @RequestBody TaskRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("Creating a new task for user ID: {}", userPrincipal.getId());
        TaskDTO createdTask = taskService.createTask(request, userPrincipal.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(createdTask);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a task", description = "Updates an existing task")
    public ResponseEntity<TaskDTO> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("Updating task ID: {} for user ID: {}", id, userPrincipal.getId());
        return ResponseEntity.ok(taskService.updateTask(id, request, userPrincipal.getId()));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a task", description = "Deletes an existing task")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        log.info("Deleting task ID: {} for user ID: {}", id, userPrincipal.getId());
        taskService.deleteTask(id, userPrincipal.getId());
        return ResponseEntity.noContent().build();
    }
}

