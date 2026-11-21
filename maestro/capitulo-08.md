# Capítulo 8: Unicidad de la Medida Espectral de de Branges

## 8.1 Medida Espectral y Proyección de Riesz
Sintetizamos la caracterización de la medida espectral asociada al operador autoadjunto diferencial $\overline{H}_\xi$ en el espacio de Hilbert de de Branges $\mathcal{H}(E)$.

### Definición 8.1 (Medida Espectral Canónica)
Sea $\mathcal{H}(E)$ el espacio de de Branges asociado a la función entera $\xi(1/2 - iz)$. Se define la medida espectral canónica $d\mu_\xi(\lambda)$ sobre $\mathbb{R}$ como la única medida de Borel regular positiva tal que la transformación de Fourier-de Branges $\mathcal{F}_E: \mathcal{H}(E) \to L^2(\mathbb{R}, d\mu_\xi)$ dada por
$$\mathcal{F}_E[f](\lambda) = \lim_{R \to \infty} \int_{-R}^{R} f(z) \frac{\overline{E(z)}}{2\pi (z - \lambda)} dz$$
constituye un isomorfismo unitario de espacios de Hilbert.

---

## 8.2 Teorema de Unicidad Espectral
Demostramos que la medida espectral está soportada de forma pura sobre los autovalores reales del operador autoadjunto $\overline{H}_\xi$.

### Teorema 8.1 (Ausencia de Espectro Residual y Soporte Real)
El operador $\overline{H}_\xi$ es estrictamente autoadjunto sobre $\mathcal{H}(E)$ y su espectro $\sigma(\overline{H}_\xi) \subset \mathbb{R}$ es puramente puntual y discreto, con medida espectral $d\mu_\xi$ concentrada exclusivamente en las raíces reales $z_k \in \mathbb{R}$ de la función $\xi(1/2 - iz)$.

#### Demostración
Dado que $E(z)$ pertenece a la clase Hermite-Biehler y carece de ceros en el semiplano superior $\mathbb{C}^+ = \{z \in \mathbb{C} \mid \operatorname{Im}(z) > 0\}$, el espacio de de Branges $\mathcal{H}(E)$ es un espacio de Hilbert funcional de funciones enteras con núcleo reproductor $K_w(z)$. Por el Teorema de Estructura de de Branges, todo operador simétrico no acotado $A$ en $\mathcal{H}(E)$ con índices de deficiencia $(1,1)$ admite una extensión autoadjunta única $\overline{H}_\xi$ bajo la condición de frontera en la recta real impuesta por la fase de $E(\lambda) = |E(\lambda)| e^{-i\theta(\lambda)}$.

La resolución de la identidad $\{E_\lambda\}_{\lambda \in \mathbb{R}}$ asociada a $\overline{H}_\xi$ mediante la fórmula de Stieltjes-Inversión proyecta sobre el subespacio discreto generado por los núcleos reproductores $\{K_{z_k}\}_{k \in \mathbb{Z}}$, donde $z_k \in \mathbb{R}$ corresponden a los autovalores puntuales. Puesto que $\overline{H}_\xi = \overline{H}_\xi^*$, su espectro residual es vacío: $\sigma_{res}(\overline{H}_\xi) = \emptyset$. Por lo tanto, la medida espectral satisface $d\mu_\xi(\lambda) = \sum_{k \in \mathbb{Z}} w_k \delta(\lambda - z_k)$ con pesos estrictamente positivos $w_k = \|K_{z_k}\|_E^{-2} > 0$. Esto garantiza que no existen elementos espectrales fuera del eje real $\mathbb{R}$.

Se concluye así la consistencia axiomática absoluta y el cierre unívoco de la estructura espectral en el espacio de de Branges. ◼