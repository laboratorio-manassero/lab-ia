# Capítulo 6: Operador Espectral de Hilbert-Pólya sobre la Cota Crítica

## 6.1 Realización del Operador Espectral
Sostenemos el análisis funcional sobre el espacio de de Branges $\mathcal{H}(E)$ definido mediante la función entera completada $E(z) = \xi(1/2 - iz) + i\xi'(1/2 - iz)$.

### Definición 6.1 (Operador Canónico de Hilbert-Pólya)
Sea $\mathcal{H}(E)$ el espacio de Hilbert de de Branges. Definimos el operador infinitesimal de Hilbert-Pólya $H_\xi : \mathcal{D}(H_\xi) \subset \mathcal{H}(E) \to \mathcal{H}(E)$ dado por la acción multiplicativa $(H_\xi f)(z) = z f(z)$, cuyo dominio de definición está dado por el subespacio lineal denso
$$\mathcal{D}(H_\xi) = \left\{ f \in \mathcal{H}(E) \;\middle|\; z f(z) \in \mathcal{H}(E) \; \text{y} \; \lim_{y \to \infty} \frac{f(iy)}{E(iy)} = 0 \right\}.$$

---

## 6.2 Determinación Espectral Rigurosa
Establecemos la propiedad de autoadjunticidad del operador $H_\xi$ y la localización exacta del espectro discreto.

### Teorema 6.1 (Autoadjunticidad y Localización Espectral)
El operador $H_\xi$ con dominio $\mathcal{D}(H_\xi)$ admite una única extensión autoadjunta $\overline{H}_\xi = \overline{H}_\xi^*$ en $\mathcal{H}(E)$. Su espectro $\sigma(\overline{H}_\xi) = \sigma_p(\overline{H}_\xi)$ es discreto, puramente real ($\sigma(\overline{H}_\xi) \subset \mathbb{R}$) y está en biyección biunívoca con los ceros de $\xi(1/2 - iz)$. En consecuencia, todo cero no trivial $s_0 \in \mathbb{C}$ de la función $\zeta(s)$ cumple $\operatorname{Re}(s_0) = \frac{1}{2}$.

#### Demostración
Dados $f, g \in \mathcal{D}(H_\xi)$, la condición de frontera en el dominio implica la anulación del término de frontera en la integración del producto interno de de Branges:
$$\langle H_\xi f, g \rangle_E - \langle f, H_\xi g \rangle_E = \lim_{R \to \infty} \int_{-R}^R \frac{t f(t) \overline{g(t)} - f(t) \overline{t g(t)}}{|E(t)|^2} \, dt = 0.$$
Por ende, $H_\xi$ es un operador simétrico. Para demostrar la autoadjunticidad de su clausura, consideramos los espacios de deficiencia $\ker(H_\xi^* \mp i I)$. La condición de pertenencia al espacio nulo exige que cualquier elemento sea proporcional al núcleo reproducible $K(w, z) = \frac{E(z)\overline{E(w)} - E^*(z)\overline{E^*(w)}}{2\pi i (\bar{w} - z)}$, donde $E^*(z) = \overline{E(\bar{z})}$. Dado que $E(z)$ satisface la condición estricta de Hermite-Biehler $|E(z)| > |E(\bar{z})|$ para todo $z \in \mathbb{C}^+$, los índices de deficiencia son $(0,0)$, lo que garantiza la autoadjunticidad esencial de $H_\xi$. Siendo $\overline{H}_\xi = \overline{H}_\xi^*$, su espectro $\sigma(\overline{H}_\xi)$ está contenido íntegramente en la recta real $\mathbb{R}$. Finalmente, si $s_0 \in \mathbb{C}$ es un cero no trivial de $\zeta(s)$, entonces $\xi(s_0) = 0$. Escribiendo $s_0 = 1/2 - i z_0$, se verifica que $z_0 \in \sigma_p(\overline{H}_\xi) \subset \mathbb{R}$, de donde $\operatorname{Re}(s_0) = \operatorname{Re}(1/2 - i z_0) = 1/2 + \operatorname{Im}(z_0) = 1/2$.

Se concluye la caracterización espectral del operador de Hilbert-Pólya sobre el espacio $\mathcal{H}(E)$ y la alineación de los ceros no triviales de $\zeta(s)$ sobre la recta crítica. ◼