---
layout: project-showcase
title: Projects
permalink: /projects/
description: Research internships and papers on synthetic training data, 3D vision, image generation, and visual recognition.
nav: true
nav_order: 2.5
navigation_group: projects
internships:
  - key: novel-view-synthesis
    summary: I co-developed a transformer that predicts a new camera view from two photos. Adding diffusion-generated views to training improved reconstruction on unfamiliar scenes.
    alt: The training pipeline uses real and generated views to train a transformer for novel view synthesis.
  - key: nvidia-mesh-properties
    title: Parts and materials in 3D meshes
    summary: I helped build a system that splits a 3D object into parts and identifies what each part is made of. I’m a co-inventor on the published U.S. patent application.
    image: /assets/img/showcase/nvidia-patent-fig3.webp
    alt: Figure 3 from the published patent application shows an input furniture mesh, part clusters, and material labels.
  - key: control2control
    summary: I worked on a way to edit images with sketches or poses. The model locates the requested change and reuses features from the original image to preserve the rest of the scene.
    alt: A sketch of glasses, the original corgi, and the edited corgi wearing sunglasses.
  - key: steered-diffusion
    summary: I developed a way to steer a pretrained diffusion model during generation. The same framework supports six tasks, including inpainting and super-resolution.
    alt: Inpainting and semantic-map inputs beside images generated with Steered Diffusion.
papers:
  - key: novel-view-synthesis
    summary: Generated camera views helped the model reconstruct scenes from two real photos, including scenes from datasets it had never trained on.
    image: /assets/img/publication_preview/home/novel-view-synthesis.webp
    alt: Two photographs of a vintage car and a view predicted from a third camera position.
  - key: gendeg
    summary: Synthetic examples of blur, haze, and other degradations helped five restoration architectures handle unfamiliar image damage.
    alt: A hazy building, two restoration outputs, and the clear reference image.
  - key: unite-and-conquer
    summary: A class label picks the subject and text sets the scene. Two diffusion models can satisfy both conditions even when they learned from different datasets.
    image: /assets/img/publication_preview/home/unite-and-conquer.webp
    alt: A terrier, teddy bear, and tree frog generated in a flower field and on a beach.
  - key: steered-diffusion
    summary: A task-specific signal guides each denoising step, letting one pretrained image generator fill missing regions, increase resolution, or follow a semantic map.
    alt: Missing image regions and face segmentation maps alongside their generated images.
  - key: maxfusion
    summary: MaxFusion combines pretrained controls for pose, depth, or layout so one image can follow several spatial instructions without retraining.
    alt: Spatial controls and generated portraits of a robot.
  - key: scale-wise-var
    summary: A link between autoregressive image generation and discrete diffusion lets a model revise each scale of an image before predicting the next.
    alt: Images from a scale-wise autoregressive generator and its refinement method.
  - key: crowddiff
    summary: Several predicted density maps give the model more chances to spot people it misses on its first count.
    alt: A crowd photograph with its reference density map and predicted maps.
  - key: petalface
    summary: Small, quality-dependent adapters help a face recognition model match low-resolution faces while keeping its pretrained backbone frozen.
    alt: High- and low-resolution face examples from the PETALface paper.
  - key: briar
    title: Long-range face recognition on BRIAR
    summary: A face photographed at long range can occupy only a few pixels. We adapted a pretrained transformer to recognize faces under those conditions.
    alt: Examples of face images and feature distributions for long-range recognition.
---

<div class="project-index">
  <div class="project-index-inner">
    <header class="project-index-header">
      <h1>Projects</h1>
      <nav aria-label="Project sections">
        <a href="#internships">Internships</a>
        <a href="#papers">Papers</a>
        <a href="{{ '/cv/' | relative_url }}">CV</a>
      </nav>
    </header>

    <section id="internships" aria-labelledby="internships-heading">
      <h2 id="internships-heading">Research internships</h2>
      <div class="index-internships">
        {% for entry in page.internships %}
          {% assign project = site.data.research_projects[entry.key] %}
          {% assign story = site.data.project_showcase[entry.key] %}
          {% assign image = entry.image | default: story.industry_image | default: story.image %}
          {% assign title = entry.title | default: project.title %}
          <article class="index-entry">
            <div class="index-figure">
              <img src="{{ image | relative_url }}" alt="{{ entry.alt | escape }}" {% if forloop.index > 2 %}loading="lazy"{% endif %} decoding="async">
            </div>
            <div class="index-entry-copy">
              <p class="index-meta"><strong>{{ project.company }}</strong><span>{{ project.period }}</span></p>
              <h3>{{ title }}</h3>
              <p class="index-summary">{{ entry.summary }}</p>
              <div class="index-links">
                <a class="index-project-link" aria-label="View {{ title | escape }} project at {{ project.company }}" href="{{ '/projects/' | append: entry.key | append: '/' | relative_url }}">View project <span aria-hidden="true">→</span></a>
                {% if entry.key == 'nvidia-mesh-properties' %}<a class="index-source" href="{{ project.source_url }}">Patent application</a>{% endif %}
              </div>
            </div>
          </article>
        {% endfor %}
      </div>
    </section>

    <section id="papers" aria-labelledby="papers-heading">
      <div class="index-heading">
        <h2 id="papers-heading">Selected papers</h2>
        <a href="{{ '/publications/' | relative_url }}">Full publication list <span aria-hidden="true">→</span></a>
      </div>
      <div class="index-filters" role="group" aria-label="Filter papers by research area" data-project-filters hidden>
        <button type="button" data-project-filter="all" aria-controls="index-papers" aria-pressed="true">All papers</button>
        <button type="button" data-project-filter="Training at scale" aria-controls="index-papers" aria-pressed="false">Large-scale training</button>
        <button type="button" data-project-filter="Control and composition" aria-controls="index-papers" aria-pressed="false">Control and composition</button>
        <button type="button" data-project-filter="3D and visual understanding" aria-controls="index-papers" aria-pressed="false">Visual recognition</button>
      </div>
      <p class="sr-only" role="status" data-filter-status>{{ page.papers.size }} papers</p>
      <div class="index-papers" id="index-papers">
        {% for entry in page.papers %}
          {% assign project = site.data.research_projects[entry.key] %}
          {% assign story = site.data.project_showcase[entry.key] %}
          {% assign title = entry.title | default: project.title %}
          {% assign image = entry.image | default: story.image %}
          {% assign paper = project.links | where: 'label', 'Paper' | first %}
          <article class="index-entry" data-project-card data-theme="{{ story.theme | escape }}">
            <div class="index-figure"><img src="{{ image | relative_url }}" alt="{{ entry.alt | escape }}" loading="lazy" decoding="async"></div>
            <div class="index-entry-copy">
              <p class="index-meta"><strong>{{ project.venue }} {{ project.year }}</strong><span>{{ story.role }}</span></p>
              <h3>{{ title }}</h3>
              <p class="index-summary">{{ entry.summary }}</p>
              <div class="index-links">
                <a class="index-project-link" aria-label="View {{ title | escape }} project" href="{{ '/projects/' | append: entry.key | append: '/' | relative_url }}">View project <span aria-hidden="true">→</span></a>
                {% if paper %}<a class="index-source" aria-label="Read the {{ title | escape }} paper" href="{{ paper.url }}">Paper</a>{% endif %}
              </div>
            </div>
          </article>
        {% endfor %}
      </div>
    </section>

    {% include showcase-credit.liquid %}

  </div>
</div>
