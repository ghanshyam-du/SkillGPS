"use client";

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, BookOpen, Code, Database, Server, Smartphone, Brain, Layout, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PreparationGuide = () => {
  const [expandedNodes, setExpandedNodes] = useState(new Set());

  const techStacks = [
    {
      id: 'ai-ml',
      name: 'AI/ML',
      icon: Brain,
      color: 'text-purple-500',
      children: [
        {
          id: 'ai-ml-foundations',
          name: 'Foundations',
          children: [
            { id: 'ai-ml-math', name: 'Mathematics (Linear Algebra, Calculus, Statistics)' },
            { id: 'ai-ml-python', name: 'Python Programming' },
            { id: 'ai-ml-numpy', name: 'NumPy & Pandas' },
          ]
        },
        {
          id: 'ai-ml-core',
          name: 'Core ML Concepts',
          children: [
            { id: 'ai-ml-supervised', name: 'Supervised Learning' },
            { id: 'ai-ml-unsupervised', name: 'Unsupervised Learning' },
            { id: 'ai-ml-reinforcement', name: 'Reinforcement Learning' },
            { id: 'ai-ml-neural', name: 'Neural Networks & Deep Learning' },
          ]
        },
        {
          id: 'ai-ml-frameworks',
          name: 'Frameworks & Tools',
          children: [
            { id: 'ai-ml-tensorflow', name: 'TensorFlow' },
            { id: 'ai-ml-pytorch', name: 'PyTorch' },
            { id: 'ai-ml-sklearn', name: 'Scikit-learn' },
            { id: 'ai-ml-keras', name: 'Keras' },
          ]
        },
        {
          id: 'ai-ml-advanced',
          name: 'Advanced Topics',
          children: [
            { id: 'ai-ml-nlp', name: 'Natural Language Processing' },
            { id: 'ai-ml-cv', name: 'Computer Vision' },
            { id: 'ai-ml-transformers', name: 'Transformers & LLMs' },
            { id: 'ai-ml-mlops', name: 'MLOps & Model Deployment' },
          ]
        }
      ]
    },
    {
      id: 'mern',
      name: 'MERN Stack',
      icon: Code,
      color: 'text-green-500',
      children: [
        {
          id: 'mern-mongodb',
          name: 'MongoDB',
          children: [
            { id: 'mern-mongo-basics', name: 'Database Fundamentals' },
            { id: 'mern-mongo-mongoose', name: 'Mongoose ODM' },
            { id: 'mern-mongo-aggregation', name: 'Aggregation Pipeline' },
            { id: 'mern-mongo-indexing', name: 'Indexing & Performance' },
          ]
        },
        {
          id: 'mern-express',
          name: 'Express.js',
          children: [
            { id: 'mern-express-routing', name: 'Routing & Middleware' },
            { id: 'mern-express-rest', name: 'RESTful API Design' },
            { id: 'mern-express-auth', name: 'Authentication & Authorization' },
            { id: 'mern-express-validation', name: 'Input Validation' },
          ]
        },
        {
          id: 'mern-react',
          name: 'React',
          children: [
            { id: 'mern-react-components', name: 'Components & Props' },
            { id: 'mern-react-hooks', name: 'Hooks (useState, useEffect, etc.)' },
            { id: 'mern-react-router', name: 'React Router' },
            { id: 'mern-react-state', name: 'State Management (Redux/Context)' },
          ]
        },
        {
          id: 'mern-node',
          name: 'Node.js',
          children: [
            { id: 'mern-node-async', name: 'Async Programming' },
            { id: 'mern-node-modules', name: 'NPM & Module System' },
            { id: 'mern-node-events', name: 'Event Loop & Streams' },
            { id: 'mern-node-security', name: 'Security Best Practices' },
          ]
        }
      ]
    },
    {
      id: 'php',
      name: 'PHP Development',
      icon: Server,
      color: 'text-blue-500',
      children: [
        {
          id: 'php-basics',
          name: 'PHP Fundamentals',
          children: [
            { id: 'php-syntax', name: 'Syntax & Data Types' },
            { id: 'php-oop', name: 'Object-Oriented Programming' },
            { id: 'php-functions', name: 'Functions & Closures' },
            { id: 'php-error', name: 'Error Handling' },
          ]
        },
        {
          id: 'php-frameworks',
          name: 'Frameworks',
          children: [
            { id: 'php-laravel', name: 'Laravel' },
            { id: 'php-symfony', name: 'Symfony' },
            { id: 'php-codeigniter', name: 'CodeIgniter' },
            { id: 'php-yii', name: 'Yii Framework' },
          ]
        },
        {
          id: 'php-database',
          name: 'Database Integration',
          children: [
            { id: 'php-mysql', name: 'MySQL/MariaDB' },
            { id: 'php-pdo', name: 'PDO & Prepared Statements' },
            { id: 'php-eloquent', name: 'Eloquent ORM' },
            { id: 'php-migrations', name: 'Database Migrations' },
          ]
        },
        {
          id: 'php-advanced',
          name: 'Advanced Concepts',
          children: [
            { id: 'php-composer', name: 'Composer & Dependency Management' },
            { id: 'php-testing', name: 'PHPUnit Testing' },
            { id: 'php-api', name: 'API Development' },
            { id: 'php-security', name: 'Security (SQL Injection, XSS)' },
          ]
        }
      ]
    },
    {
      id: 'mobile',
      name: 'Mobile Development',
      icon: Smartphone,
      color: 'text-pink-500',
      children: [
        {
          id: 'mobile-android',
          name: 'Android',
          children: [
            { id: 'mobile-android-kotlin', name: 'Kotlin Programming' },
            { id: 'mobile-android-jetpack', name: 'Jetpack Components' },
            { id: 'mobile-android-ui', name: 'UI/UX Design' },
            { id: 'mobile-android-arch', name: 'MVVM Architecture' },
          ]
        },
        {
          id: 'mobile-ios',
          name: 'iOS',
          children: [
            { id: 'mobile-ios-swift', name: 'Swift Programming' },
            { id: 'mobile-ios-uikit', name: 'UIKit Framework' },
            { id: 'mobile-ios-swiftui', name: 'SwiftUI' },
            { id: 'mobile-ios-core', name: 'Core Data & Networking' },
          ]
        },
        {
          id: 'mobile-cross',
          name: 'Cross-Platform',
          children: [
            { id: 'mobile-cross-react', name: 'React Native' },
            { id: 'mobile-cross-flutter', name: 'Flutter & Dart' },
            { id: 'mobile-cross-ionic', name: 'Ionic Framework' },
            { id: 'mobile-cross-xamarin', name: 'Xamarin' },
          ]
        }
      ]
    },
    {
      id: 'devops',
      name: 'DevOps & Cloud',
      icon: Shield,
      color: 'text-orange-500',
      children: [
        {
          id: 'devops-containers',
          name: 'Containerization',
          children: [
            { id: 'devops-docker', name: 'Docker' },
            { id: 'devops-kubernetes', name: 'Kubernetes' },
            { id: 'devops-compose', name: 'Docker Compose' },
          ]
        },
        {
          id: 'devops-cicd',
          name: 'CI/CD',
          children: [
            { id: 'devops-jenkins', name: 'Jenkins' },
            { id: 'devops-github', name: 'GitHub Actions' },
            { id: 'devops-gitlab', name: 'GitLab CI' },
            { id: 'devops-circleci', name: 'CircleCI' },
          ]
        },
        {
          id: 'devops-cloud',
          name: 'Cloud Platforms',
          children: [
            { id: 'devops-aws', name: 'AWS (EC2, S3, Lambda)' },
            { id: 'devops-azure', name: 'Microsoft Azure' },
            { id: 'devops-gcp', name: 'Google Cloud Platform' },
            { id: 'devops-terraform', name: 'Terraform (IaC)' },
          ]
        },
        {
          id: 'devops-monitoring',
          name: 'Monitoring & Logging',
          children: [
            { id: 'devops-prometheus', name: 'Prometheus' },
            { id: 'devops-grafana', name: 'Grafana' },
            { id: 'devops-elk', name: 'ELK Stack' },
            { id: 'devops-datadog', name: 'Datadog' },
          ]
        }
      ]
    },
    {
      id: 'fullstack',
      name: 'Full Stack',
      icon: Layout,
      color: 'text-indigo-500',
      children: [
        {
          id: 'fullstack-frontend',
          name: 'Frontend Technologies',
          children: [
            { id: 'fullstack-html', name: 'HTML5 & Semantic Markup' },
            { id: 'fullstack-css', name: 'CSS3 & Responsive Design' },
            { id: 'fullstack-js', name: 'JavaScript (ES6+)' },
            { id: 'fullstack-typescript', name: 'TypeScript' },
          ]
        },
        {
          id: 'fullstack-backend',
          name: 'Backend Technologies',
          children: [
            { id: 'fullstack-nodejs', name: 'Node.js & Express' },
            { id: 'fullstack-python', name: 'Python (Django/Flask)' },
            { id: 'fullstack-java', name: 'Java (Spring Boot)' },
            { id: 'fullstack-dotnet', name: '.NET Core' },
          ]
        },
        {
          id: 'fullstack-database',
          name: 'Databases',
          children: [
            { id: 'fullstack-sql', name: 'SQL (PostgreSQL, MySQL)' },
            { id: 'fullstack-nosql', name: 'NoSQL (MongoDB, Redis)' },
            { id: 'fullstack-graphql', name: 'GraphQL' },
            { id: 'fullstack-orm', name: 'ORMs (Prisma, Sequelize)' },
          ]
        }
      ]
    },
    {
      id: 'data',
      name: 'Data Engineering',
      icon: Database,
      color: 'text-cyan-500',
      children: [
        {
          id: 'data-pipeline',
          name: 'Data Pipeline',
          children: [
            { id: 'data-etl', name: 'ETL Processes' },
            { id: 'data-airflow', name: 'Apache Airflow' },
            { id: 'data-kafka', name: 'Apache Kafka' },
            { id: 'data-spark', name: 'Apache Spark' },
          ]
        },
        {
          id: 'data-warehouse',
          name: 'Data Warehousing',
          children: [
            { id: 'data-snowflake', name: 'Snowflake' },
            { id: 'data-redshift', name: 'Amazon Redshift' },
            { id: 'data-bigquery', name: 'Google BigQuery' },
            { id: 'data-modeling', name: 'Data Modeling' },
          ]
        },
        {
          id: 'data-tools',
          name: 'Tools & Languages',
          children: [
            { id: 'data-sql', name: 'Advanced SQL' },
            { id: 'data-python', name: 'Python (Pandas, NumPy)' },
            { id: 'data-scala', name: 'Scala' },
            { id: 'data-dbt', name: 'dbt (Data Build Tool)' },
          ]
        }
      ]
    }
  ];

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const TreeNode = ({ node, level = 0 }: { node: any; level?: number }) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = expandedNodes.has(node.id);
    const Icon = node.icon;

    return (
      <div className="select-none">
        <div
          className={`flex items-center gap-2 py-2 px-3 rounded-lg hover:bg-accent/50 cursor-pointer transition-colors ${
            level === 0 ? 'font-semibold' : ''
          }`}
          style={{ paddingLeft: `${level * 1.5 + 0.75}rem` }}
          onClick={() => hasChildren && toggleNode(node.id)}
        >
          {hasChildren && (
            <span className="flex-shrink-0">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </span>
          )}
          {!hasChildren && <span className="w-4 flex-shrink-0" />}
          
          {Icon && level === 0 && (
            <Icon className={`w-5 h-5 ${node.color} flex-shrink-0`} />
          )}
          
          <span className={`${level === 0 ? 'text-base' : 'text-sm'} ${
            level === 0 ? 'text-foreground' : 'text-muted-foreground'
          }`}>
            {node.name}
          </span>
        </div>

        {hasChildren && isExpanded && (
          <div>
            {node.children.map(child => (
              <TreeNode key={child.id} node={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const expandAll = () => {
    const allIds = new Set();
    const collectIds = (nodes) => {
      nodes.forEach(node => {
        if (node.children && node.children.length > 0) {
          allIds.add(node.id);
          collectIds(node.children);
        }
      });
    };
    collectIds(techStacks);
    setExpandedNodes(allIds);
  };

  const collapseAll = () => {
    setExpandedNodes(new Set());
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold text-foreground">Preparation Guide</h1>
          </div>
          <p className="text-muted-foreground">
            Comprehensive learning paths for various tech stacks and technologies
          </p>
        </div>

        <div className="flex gap-2 mb-4">
          <Button 
            onClick={expandAll} 
            variant="outline" 
            size="sm"
            className="border-border hover:border-accent"
          >
            Expand All
          </Button>
          <Button 
            onClick={collapseAll} 
            variant="outline" 
            size="sm"
            className="border-border hover:border-accent"
          >
            Collapse All
          </Button>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Technology Stacks & Learning Paths</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {techStacks.map(stack => (
                <TreeNode key={stack.id} node={stack} />
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-secondary/50 rounded-lg border border-border">
          <h3 className="font-semibold text-foreground mb-2">How to use this guide:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Click on any category to expand and see sub-topics</li>
            <li>• Start with Foundations before moving to Advanced topics</li>
            <li>• Practice each topic with hands-on projects</li>
            <li>• Use "Expand All" to see the complete learning path</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PreparationGuide;

