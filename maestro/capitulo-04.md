# Capítulo 4: Espacios de Sobolev Espectrales e Invariancia en la Línea Crítica

## 4.1 Dominio Soboleviano del Generador Espectral
Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$, dotado del producto escalar canónico $\langle h, g \rangle = \int_{-\infty}^\infty h(t) \overline{g(t)} \, dt$, consideramos la caracterización del dominio de las potencias del operador de dilación autoadjunto $A = \overline{-i \frac{d}{dt}}$ introducido en el Capítulo 3.

### Definición 4.1 (Espacio de Sobolev Espectral $\mathcal{H}^\alpha(\mathbb{R})$)
Para cada $\alpha \ge 0$, se define el espacio de Sobolev espectral $\mathcal{H}^\alpha(\mathbb{R}) \subset L^2(\mathbb{R}, dt)$ asociado a $A$ como el espacio de Hilbert denso:
$$\mathcal{H}^\alpha(\mathbb{R}) = \left\{ h \in L^2(\mathbb{R}, dt) \;\middle|\; \int_{-\infty}^\infty (1 + \gamma^2)^\alpha |(\mathcal{F}h)(\gamma)|^2 d\gamma < \infty \right\},$$
dotado de la norma $\|h\|_{\mathcal{H}^\alpha}^2 = \int_{-\infty}^\infty (1 + \gamma^2)^\alpha |(\mathcal{F}h)(\gamma)|^2 d\gamma$.

---

## 4.2 Proyección Isométrica y Continuidad del Espectro
Establecemos la relación entre el operador autoadjunto $A$ y la prolongación analítica de la transformada de Mellin sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

### Lema 4.1 (Isometría Espectral en la Línea Crítica)
Sea $\mathcal{M}_{1/2}: L^2((0,\infty), x^{-1}dx) \to L^2(\mathbb{R}, d\gamma)$ la transformada de Mellin evaluada sobre la línea crítica. Para todo $f \in \mathcal{D}(H)$, el operador $H = -ix\frac{d}{dx} - \frac{i}{2}I$ satisface la equivalencia funcional
$$\mathcal{M}_{1/2}(H f)(\gamma) = \gamma (\mathcal{M}_{1/2} f)(\gamma),$$
y preserva de forma isométrica el espacio de Sobolev espectral $\mathcal{H}^1(\mathbb{R})$.

#### Demostración
La aplicación $\mathcal{M}_{1/2}$ se factoriza unívocamente como $\mathcal{M}_{1/2} = \mathcal{F} \circ W$, donde $W: L^2((0,\infty), x^{-1}dx) \to L^2(\mathbb{R}, dt)$ es el isomorfismo unitario $(Wf)(t) = e^{t/2}f(e^t)$.

Directamente de la acción diferencial, se verifica que $W H W^{-1} = A = -i\frac{d}{dt}$ sobre el dominio denso $C_c^\infty(\mathbb{R})$. Dado que la transformada de Fourier $\mathcal{F}$ es una isometría unitaria sobre $L^2(\mathbb{R})$ por el Teorema de Plancherel, obtenemos:
$$\mathcal{M}_{1/2}(H f) = \mathcal{F}(W H W^{-1} W f) = \mathcal{F}(A W f) = M_\gamma \mathcal{F}(W f) = \gamma \mathcal{M}_{1/2}(f).$$
Adicionalmente, aplicando la definición de la norma en $\mathcal{H}^1(\mathbb{R})$:
$$\|H f\|_{L^2(M)}^2 = \|\mathcal{M}_{1/2}(H f)\|_{L^2(\mathbb{R})}^2 = \int_{-\infty}^\infty \gamma^2 |(\mathcal{M}_{1/2}f)(\gamma)|^2 d\gamma < \infty,$$
lo que demuestra que $f \in \mathcal{D}(H)$ si y solo si $\mathcal{M}_{1/2}f \in \mathcal{H}^1(\mathbb{R})$, conservando rigurosamente la estructura métrica de Hilbert. ◼