---
layout: project-showcase
title: Projects
permalink: /projects/
description: Explore Nithin Gopalakrishnan Nair’s research on multimodal generation and 3D vision, including Steered Diffusion, Unite and Conquer, and MaxFusion.
og_image: /assets/img/showcase/unite-curated-lead.webp
nav: true
nav_order: 2.5
navigation_group: projects
internships:
  - key: novel-view-synthesis
    summary: I trained a transformer on diffusion-generated views to reconstruct scenes from two photos (ICCV 2025).
    alt: The training pipeline uses real and generated views to train a transformer for novel view synthesis.
  - key: nvidia-mesh-properties
    title: Parts and materials in 3D meshes
    summary: I built SmartTagger to identify the parts of a 3D mesh and estimate their materials and physical properties.
    image: /assets/img/showcase/nvidia-materials-feature.webp
    alt: A wooden dresser and an upholstered barstool beside color-coded estimates of their materials.
  - key: control2control
    summary: I built a diffusion editor that can add glasses from a sketch or move a cup when you drag a box.
    alt: A sketch of glasses, the original corgi, and the edited corgi wearing sunglasses.
  - key: steered-diffusion
    summary: I steered one pretrained diffusion model through six tasks, including inpainting and colorization (ICCV 2023).
    alt: Inpainting and semantic-map inputs beside images generated with Steered Diffusion.
papers:
  - key: unite-and-conquer
    summary: I combined two independently trained diffusion models so a class label picks the subject and a text prompt sets the scene.
    image: /assets/img/publication_preview/home/unite-and-conquer.webp
    alt: A terrier, teddy bear, and tree frog generated in a flower field and on a beach.
  - key: steered-diffusion
    summary: I developed inference-time guidance for image restoration and generation. The same model can fill in missing pixels or follow a face segmentation map.
    alt: Missing image regions and face segmentation maps alongside their generated images.
  - key: maxfusion
    summary: I combined pretrained spatial controls so an image can follow both a person’s pose and the scene’s depth.
    alt: Spatial controls and generated portraits of a robot.
  - key: novel-view-synthesis
    summary: A single photo can supply a training example for 3D reconstruction. Generated views are the inputs, and the original photo gives the model a real target.
    image: /assets/img/publication_preview/home/novel-view-synthesis.webp
    alt: Two photographs of a vintage car and a view predicted from a third camera position.
  - key: scale-wise-var
    summary: A link between autoregressive image generation and discrete diffusion lets a model revise each scale of an image before predicting the next.
    alt: Images from a scale-wise autoregressive generator and its refinement method.
  - key: briar
    title: Long-range face recognition on BRIAR
    summary: A face photographed at long range can occupy only a few pixels. We adapted a pretrained transformer to recognize faces under those conditions.
    alt: Examples of face images and feature distributions for long-range recognition.
  - key: gendeg
    summary: Synthetic examples of blur, haze, and other degradations helped five restoration architectures handle unfamiliar image damage.
    alt: A hazy building, two restoration outputs, and the clear reference image.
  - key: crowddiff
    summary: Several predicted density maps give the model more chances to spot people it misses on its first count.
    alt: A crowd photograph with its reference density map and predicted maps.
  - key: petalface
    summary: Small, quality-dependent adapters help a face recognition model match low-resolution faces while keeping its pretrained backbone frozen.
    alt: High- and low-resolution face examples from the PETALface paper.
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
                {% for link in project.links %}{% if link.label == 'Patent application' %}<a class="index-source" href="{{ link.url }}">Patent application</a>{% endif %}{% endfor %}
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
