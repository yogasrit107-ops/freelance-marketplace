use axum::{
    extract::State,
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tower_http::cors::CorsLayer;

#[derive(Debug, Serialize, Deserialize, Clone)]
struct Project {
    title: String,
    budget: String,
    description: String,
}

type AppState = Arc<Mutex<Vec<Project>>>;

async fn home() -> &'static str {
    "Freelance Marketplace API"
}

async fn get_projects(
    State(state): State<AppState>,
) -> Json<Vec<Project>> {
    let projects = state.lock().unwrap();
    Json(projects.clone())
}

async fn create_project(
    State(state): State<AppState>,
    Json(project): Json<Project>,
) -> Json<Project> {
    let mut projects = state.lock().unwrap();

    println!("New Project: {}", project.title);

    projects.push(project.clone());

    Json(project)
}

#[tokio::main]
async fn main() {
    let state: AppState = Arc::new(Mutex::new(Vec::new()));

    let app = Router::new()
        .route("/", get(home))
        .route("/projects", get(get_projects))
        .route("/projects", post(create_project))
        .with_state(state)
        .layer(CorsLayer::permissive());

    let listener = tokio::net::TcpListener::bind("127.0.0.1:8080")
        .await
        .unwrap();

    println!("Server running on http://127.0.0.1:8080");

    axum::serve(listener, app)
        .await
        .unwrap();
}