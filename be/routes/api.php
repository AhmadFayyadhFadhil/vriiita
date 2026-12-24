<?php

use App\Http\Controllers\Api\AdminPortfolioController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PublicPortfolioController;
use Illuminate\Support\Facades\Route;

// Public Portfolio Endpoints (No Login Required)
Route::get('/portfolio', [PublicPortfolioController::class, 'index']);
Route::get('/projects', [PublicPortfolioController::class, 'projects']);
Route::get('/projects/{slug}', [PublicPortfolioController::class, 'showProject']);
Route::get('/resume/download', [PublicPortfolioController::class, 'downloadResume']);
Route::get('/media/hero', [PublicPortfolioController::class, 'heroImage']);
Route::post('/messages', [PublicPortfolioController::class, 'storeMessage'])->middleware('throttle:10,1');
Route::post('/support/increment', [PublicPortfolioController::class, 'incrementSupport'])->middleware('throttle:20,1');

// Admin Authentication
Route::post('/admin/login', [AuthController::class, 'login'])->middleware('throttle:10,1');

// Protected Master CMS Admin Endpoints
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::put('/account', [AuthController::class, 'updateAccount']);

    Route::get('/dashboard', [AdminPortfolioController::class, 'dashboard']);

    Route::get('/profile', [AdminPortfolioController::class, 'getProfile']);
    Route::put('/profile', [AdminPortfolioController::class, 'updateProfile']);

    Route::get('/sections', [AdminPortfolioController::class, 'getSections']);
    Route::put('/sections', [AdminPortfolioController::class, 'updateSections']);

    Route::get('/projects', [AdminPortfolioController::class, 'listProjects']);
    Route::post('/projects', [AdminPortfolioController::class, 'storeProject']);
    Route::put('/projects/{project}', [AdminPortfolioController::class, 'updateProject']);
    Route::delete('/projects/{project}', [AdminPortfolioController::class, 'destroyProject']);

    Route::get('/capabilities', [AdminPortfolioController::class, 'listCapabilities']);
    Route::post('/capabilities', [AdminPortfolioController::class, 'storeCapability']);
    Route::put('/capabilities/{capability}', [AdminPortfolioController::class, 'updateCapability']);
    Route::delete('/capabilities/{capability}', [AdminPortfolioController::class, 'destroyCapability']);

    Route::get('/tools', [AdminPortfolioController::class, 'listTools']);
    Route::post('/tools', [AdminPortfolioController::class, 'storeTool']);
    Route::put('/tools/{tool}', [AdminPortfolioController::class, 'updateTool']);
    Route::delete('/tools/{tool}', [AdminPortfolioController::class, 'destroyTool']);

    Route::get('/awards', [AdminPortfolioController::class, 'listAwards']);
    Route::post('/awards', [AdminPortfolioController::class, 'storeAward']);
    Route::put('/awards/{award}', [AdminPortfolioController::class, 'updateAward']);
    Route::delete('/awards/{award}', [AdminPortfolioController::class, 'destroyAward']);

    Route::get('/award-photos', [AdminPortfolioController::class, 'listAwardPhotos']);
    Route::post('/award-photos', [AdminPortfolioController::class, 'storeAwardPhoto']);
    Route::put('/award-photos/{awardPhoto}', [AdminPortfolioController::class, 'updateAwardPhoto']);
    Route::delete('/award-photos/{awardPhoto}', [AdminPortfolioController::class, 'destroyAwardPhoto']);

    Route::get('/trainings', [AdminPortfolioController::class, 'listTrainings']);
    Route::post('/trainings', [AdminPortfolioController::class, 'storeTraining']);
    Route::put('/trainings/{training}', [AdminPortfolioController::class, 'updateTraining']);
    Route::delete('/trainings/{training}', [AdminPortfolioController::class, 'destroyTraining']);

    Route::get('/messages', [AdminPortfolioController::class, 'listMessages']);
    Route::patch('/messages/{message}/read', [AdminPortfolioController::class, 'markMessageRead']);
    Route::delete('/messages/{message}', [AdminPortfolioController::class, 'destroyMessage']);
});
